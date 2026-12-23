#!/usr/bin/env node
/*
 * port-legacy-css.mjs — turns the stacked <style> blocks of a legacy ORIGENNT page into CSS Modules
 * without changing what the CSS does.
 *
 * Why this exists: the old pages stack 20–40 style blocks that override each other by order and
 * specificity, and their markup/scripts use plain class names. Renaming every class to a module class
 * would be a rewrite. Instead every rule is kept verbatim, in its original order, and scoped like this:
 *
 *     .hero h1                 →  :where(html:has(.MARKER)) :global(.hero) h1
 *     html.orx-ready .hero     →  html:global(.orx-ready):where(:has(.MARKER)) :global(.hero)
 *     body.menu-open           →  :where(html:has(.MARKER)) body:global(.menu-open)
 *
 * `.MARKER` is a local (hashed) class the page puts on one of its elements, so the CSS only applies
 * while that page/component is in the document. `:where()` adds zero specificity, so the cascade is
 * exactly the original one. Keyframes stay local to the module (Turbopack renames them consistently).
 *
 * Usage (from web/):
 *   node scripts/port-legacy-css.mjs <config.json> [report.json]
 * Config:
 *   {
 *     "html": "../index.html",                       // legacy page
 *     "insert": [{ "afterHeadStyles": true, "file": "scripts/legacy/tailwind-cdn-index.css" },
 *                { "atEnd": true, "file": "scripts/legacy/fixes/<page>.css" }],   // layout fixes (D21), win the cascade
 *     "outputs": [
 *       { "file": "app/page.module.css", "marker": "home", "region": "*" },   // every rule
 *       { "file": "components/layout/SiteHeader.module.css", "marker": "siteHeader",
 *         "region": "header", "roots": [".utility", ".main-nav", ".mobile-menu-layer"] }
 *     ],
 *     "regions": { "header": [".utility", "#mainNav", "#mobileMenu"], "footer": ["footer.footer"], ... },
 *     "stateTokens": ["scrolled", "open", ...]          // classes added by JS (ignored when routing)
 *   }
 * A region output gets only rules that can match elements inside that region (decided from the class/id
 * names that occur there), plus element-only rules scoped to the region roots, plus the inheritable
 * properties of html/body rules applied to the roots — so the component also looks right on pages that
 * do not carry the legacy page CSS.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";
import { parse } from "parse5";

const cfgPath = resolve(process.argv[2] ?? "");
const cfg = JSON.parse(await readFile(cfgPath, "utf8"));
const base = dirname(cfgPath);
const rel = (p) => resolve(base, p);

/* ---------- 1. collect style blocks in document order ---------- */
const html = await readFile(rel(cfg.html), "utf8");
const doc = parse(html);
const styles = []; // {css, where:'head'|'body', id}
const elements = []; // flat list of {node, ancestors}
function walk(node, ancestors, where) {
  for (const child of node.childNodes ?? []) {
    if (!child.tagName) continue;
    const w = child.tagName === "head" ? "head" : child.tagName === "body" ? "body" : where;
    if (child.tagName === "style") {
      const css = (child.childNodes ?? []).map((t) => t.value ?? "").join("");
      const id = child.attrs.find((a) => a.name === "id")?.value ?? "";
      styles.push({ css, where: w, id });
      continue;
    }
    elements.push({ node: child, ancestors });
    walk(child.content ?? child, [...ancestors, child], w);
  }
}
walk(doc, [], "head");
const blocks = [];
for (const ins of cfg.insert ?? []) ins.css = await readFile(rel(ins.file), "utf8");
const lastHead = styles.map((s) => s.where).lastIndexOf("head");
// Page without head <style> blocks (e.g. ORIGENNT-HR, which links an external stylesheet): inserts come first.
if (lastHead === -1) for (const ins of cfg.insert ?? []) if (ins.afterHeadStyles) blocks.push({ label: ins.file, css: ins.css });
styles.forEach((s, i) => {
  blocks.push({ label: s.id || `style#${i}`, css: s.css });
  if (i === lastHead) for (const ins of cfg.insert ?? []) if (ins.afterHeadStyles) blocks.push({ label: ins.file, css: ins.css });
});
// Layout fixes on top of the legacy CSS (Phase 6, decision D21): appended after every legacy block, so they win
// the cascade, and scoped exactly like the legacy rules. Hand-written, in scripts/legacy/fixes/.
for (const ins of cfg.insert ?? []) if (ins.atEnd) blocks.push({ label: ins.file, css: ins.css });

/* ---------- 2. region token sets (class + id names present inside each region) ---------- */
const attr = (n, name) => n.attrs?.find((a) => a.name === name)?.value;
const tokensOf = (n) => {
  const t = [];
  for (const c of (attr(n, "class") ?? "").split(/\s+/)) if (c) t.push("." + c);
  const id = attr(n, "id");
  if (id) t.push("#" + id);
  return t;
};
const matchesRoot = (n, sel) => {
  // very small matcher for region root selectors: tag, .class, #id combos
  const m = sel.match(/^([a-z0-9-]*)((?:[.#][\w-]+)*)$/i);
  if (!m) throw new Error("Unsupported region root " + sel);
  if (m[1] && n.tagName !== m[1]) return false;
  const own = new Set(tokensOf(n));
  return (m[2].match(/[.#][\w-]+/g) ?? []).every((t) => own.has(t));
};
const regionTokens = {};
const regionTagSets = {};
for (const [region, roots] of Object.entries(cfg.regions ?? {})) {
  const set = new Set();
  for (const { node, ancestors } of elements) {
    const chain = [...ancestors, node];
    if (chain.some((a) => roots.some((r) => matchesRoot(a, r)))) tokensOf(node).forEach((t) => set.add(t));
  }
  for (const t of cfg.extraRegionTokens?.[region] ?? []) set.add(t);
  regionTokens[region] = set;
  const tags = new Set();
  for (const { node, ancestors } of elements) if ([...ancestors, node].some((a) => roots.some((r) => matchesRoot(a, r)))) tags.add(node.tagName);
  regionTagSets[region] = tags;
}
const state = new Set((cfg.stateTokens ?? []).map((t) => (/^[.#]/.test(t) ? t : "." + t)));

/* ---------- 3. selector helpers ---------- */
const INHERITABLE = /^(color|font|font-.*|line-height|letter-spacing|word-spacing|text-(align|indent|transform|rendering|shadow)|-webkit-font-smoothing|-moz-osx-font-smoothing|font-feature-settings|font-variation-settings|visibility|cursor|direction|white-space|quotes|tab-size|-moz-tab-size|-webkit-text-size-adjust|-webkit-tap-highlight-color)$/;

const isRootNode = (n) => (n.type === "tag" && /^(html|body)$/i.test(n.value)) || (n.type === "pseudo" && n.value === ":root");
const isPseudoElement = (n) => n.type === "pseudo" && (n.value.startsWith("::") || /^:(before|after|first-line|first-letter)$/i.test(n.value));
const splitFirst = (nodes) => {
  const i = nodes.findIndex((n) => n.type === "combinator");
  return i === -1 ? [nodes, []] : [nodes.slice(0, i), nodes.slice(i)];
};

// Does this selector (or a compound list) identify elements by class/id at all?
// Classes on <html>/<body> and JS state classes are conditions, not identity.
function identity(part) {
  const [first] = splitFirst(part.nodes);
  const skipFirst = first.some(isRootNode);
  let found = false;
  let inFirst = true;
  for (const n of part.nodes) {
    if (n.type === "combinator") { inFirst = false; continue; }
    if (inFirst && skipFirst) continue;
    if ((n.type === "class" || n.type === "id") && !state.has((n.type === "class" ? "." : "#") + n.value)) found = true;
    if (n.type === "pseudo" && /^:(where|is|matches)$/.test(n.value) && n.nodes.some(identity)) found = true;
  }
  return found;
}

// Can the selector match elements inside a region? Every class/id must occur in the region;
// for :where()/:is() lists, at least one alternative must fit. :not()/:has() are conditions.
function fits(part, set) {
  const [first] = splitFirst(part.nodes);
  const skipFirst = first.some(isRootNode);
  let inFirst = true;
  for (const n of part.nodes) {
    if (n.type === "combinator") { inFirst = false; continue; }
    if (inFirst && skipFirst) continue;
    if (n.type === "class" || n.type === "id") {
      const t = (n.type === "class" ? "." : "#") + n.value;
      if (!state.has(t) && !set.has(t)) return false;
    }
    if (n.type === "pseudo" && /^:(where|is|matches)$/.test(n.value) && n.nodes.some(identity) && !n.nodes.some((alt) => fits(alt, set))) return false;
  }
  return true;
}

// element-only rules for tags that never occur in the region are dropped (html/body compound ignored)
function tagsFit(part, tags) {
  const [first] = splitFirst(part.nodes);
  const skipFirst = first.some(isRootNode);
  let inFirst = true;
  for (const n of part.nodes) {
    if (n.type === "combinator") { inFirst = false; continue; }
    if (inFirst && skipFirst) continue;
    if (n.type === "tag" && !tags.has(n.value.toLowerCase())) return false;
  }
  return true;
}

function globalize(part) {
  // wrap every class / id in :global(), recursively (inside :not(), :is(), :has() ...)
  part.walk((n) => {
    if (n.type === "class" || n.type === "id") {
      const g = selectorParser.pseudo({ value: ":global" });
      const inner = selectorParser.selector();
      inner.append(n.clone());
      g.append(inner);
      n.replaceWith(g);
    }
  });
}

const str = (nodes) => nodes.map(String).join("");

// Full-page output: keep the selector, add the zero-specificity page condition.
function scopePart(part, marker) {
  const p = part.clone();
  globalize(p);
  const [first, rest] = splitFirst(p.nodes);
  const isHtml = first.some((n) => (n.type === "tag" && /^html$/i.test(n.value)) || (n.type === "pseudo" && n.value === ":root"));
  if (isHtml) return [`${str(first).trim()}:where(:has(.${marker}))${str(rest)}`];
  return [`:where(html:has(.${marker})) ${p.toString().trim()}`];
}

// Region output, element-only selector: confine it to the region roots (and the roots themselves).
// Returns { selectors, inherit } — html/body-only rules hand their inheritable properties to the roots.
function scopeElementPart(part, marker, roots) {
  const p = part.clone();
  globalize(p);
  const [first, rest] = splitFirst(p.nodes);
  const mark = `:where(:has(.${marker}))`;
  const R = `:where(${roots.map((r) => `:global(${r})`).join(", ")})`;
  if (first.some(isRootNode)) {
    const isHtml = first.some((n) => (n.type === "tag" && /^html$/i.test(n.value)) || (n.type === "pseudo" && n.value === ":root"));
    const cond = isHtml ? `${str(first).trim()}${mark}` : `:where(html:has(.${marker})) ${str(first).trim()}`;
    if (first.some(isPseudoElement)) return { selectors: [] }; // body::before etc.
    if (!rest.length) return { selectors: [], inherit: `${cond} ${R}` };
    // html.x a  →  html.x :where(R) a   and   html.x a:where(R)
    const restStr = str(rest).trim().replace(/^[>+~]?\s*/, "");
    const combinator = String(rest[0]).trim();
    return { selectors: [`${cond} ${R} ${restStr}`, ...(combinator === "" || combinator === ">" ? [selfVariant(`${cond} `, rest.slice(1), R)] : [])] };
  }
  const page = `:where(html:has(.${marker}))`;
  return { selectors: [`${page} ${R} ${p.toString().trim()}`, selfVariant(`${page} `, p.nodes, R)] };
}

// put :where(R) on the first compound (before any pseudo-element) → the root element itself
function selfVariant(prefix, nodes, R) {
  const [first, rest] = splitFirst(nodes);
  const pe = first.findIndex(isPseudoElement);
  const head = pe === -1 ? str(first).trim() : str(first.slice(0, pe)).trim();
  const tail = pe === -1 ? "" : str(first.slice(pe)).trim();
  return `${prefix}${head}${R}${tail}${str(rest)}`;
}

/* ---------- 4. build each output ---------- */
const parsedBlocks = blocks.map((b) => ({ ...b, root: postcss.parse(b.css, { from: b.label }) }));
const report = { elementOnly: [] };

for (const out of cfg.outputs) {
  const result = postcss.root();
  const rootsWhere = out.region === "*" ? null : out.roots;
  const usedAnimations = new Set();
  const keyframes = [];

  const clonePath = (node, target) => {
    // recreate at-rule wrappers (media/supports) for a rule
    const chain = [];
    for (let p = node.parent; p && p.type !== "root"; p = p.parent) chain.unshift(p);
    let parent = target;
    for (const at of chain) {
      const last = parent.last;
      if (last && last.type === "atrule" && last.name === at.name && last.params === at.params && last.__src === at) parent = last;
      else {
        const c = at.clone({ nodes: [] });
        c.__src = at;
        parent.append(c);
        parent = c;
      }
    }
    return parent;
  };

  for (const b of parsedBlocks) {
    result.append(postcss.comment({ text: ` ── ${b.label} ── ` }));
    b.root.walk((node) => {
      if (node.type === "atrule" && /keyframes$/i.test(node.name)) {
        keyframes.push({ node });
        return;
      }
      if (node.type !== "rule") return;
      if (node.parent.type === "atrule" && /keyframes$/i.test(node.parent.name)) return;
      const parts = [];
      const inherit = [];
      selectorParser((sel) => {
        sel.each((part) => {
          if (part.nodes.some((n) => n.type === "pseudo" && n.value === ":host")) return; // shadow DOM only
          if (out.region === "*") {
            parts.push(...scopePart(part, out.marker));
            return;
          }
          if (!identity(part)) {
            if (!tagsFit(part, regionTagSets[out.region])) return;
            const r = scopeElementPart(part, out.marker, rootsWhere);
            parts.push(...r.selectors);
            if (r.inherit) inherit.push(r.inherit);
            if (out === cfg.outputs[1]) report.elementOnly.push(part.toString().trim());
          } else if (fits(part, regionTokens[out.region])) {
            // Confine to the region roots too: a shared component's module is loaded on pages whose own
            // markup reuses the same class names (e.g. `.primary-button`), and must not restyle them.
            parts.push(...scopeElementPart(part, out.marker, rootsWhere).selectors);
          }
        });
      }).processSync(node.selector);
      if (parts.length) {
        const parent = clonePath(node, result);
        const c = node.clone({ selector: parts.join(",\n") });
        parent.append(c);
        c.walkDecls((d) => {
          if (/^animation(-name)?$/.test(d.prop)) d.value.split(/[\s,]+/).forEach((w) => usedAnimations.add(w));
        });
      }
      if (inherit.length) {
        // html/body rules → their inheritable declarations go onto the region roots
        const decls = node.nodes.filter((d) => d.type === "decl" && (INHERITABLE.test(d.prop) || d.prop.startsWith("--")));
        if (decls.length) {
          const parent = clonePath(node, result);
          const c = postcss.rule({ selector: inherit.join(",\n") });
          decls.forEach((d) => c.append(d.clone()));
          parent.append(c);
        }
      }
    });
  }
  // keyframes: everything for the full page output, only the referenced ones for region outputs
  for (const { node } of keyframes) {
    if (out.region !== "*" && !usedAnimations.has(node.params.trim())) continue;
    const parent = clonePath(node, result);
    parent.append(node.clone());
  }
  // remove block comments that ended up with nothing after them (region outputs)
  if (out.region !== "*") {
    const all = result.nodes;
    const empty = all.filter((n, i) => n.type === "comment" && n.text.startsWith(" ── ") && (!all[i + 1] || all[i + 1].type === "comment"));
    empty.forEach((n) => n.remove());
  }
  const header = `/* GENERATED by scripts/port-legacy-css.mjs from ${cfg.html} — do not edit by hand.\n   Re-run the script instead (see the header of the script for how the scoping works). */\n`;
  await mkdir(dirname(rel(out.file)), { recursive: true });
  let css = result.toString();
  // "unlessAttr": the component's CSS steps aside on pages that carry their own copy of these rules
  // (old pages that hand-copied the homepage header/footer CSS mark their root with this attribute).
  if (out.unlessAttr) css = css.split(`:has(.${out.marker})`).join(`:has(.${out.marker}):not(:has([${out.unlessAttr}]))`);
  await writeFile(rel(out.file), header + css + "\n");
  console.log(`wrote ${out.file} (${result.nodes.length} top-level nodes)`);
}
const reportPath = process.argv[3];
if (reportPath) {
  await writeFile(resolve(reportPath), JSON.stringify({ elementOnly: [...new Set(report.elementOnly)] }, null, 2));
  console.log("report →", reportPath);
}
