#!/usr/bin/env node
/*
 * port-legacy-html.mjs — prints the JSX for parts of a legacy page, as a starting point for page.tsx.
 *
 * Usage (from web/):
 *   node scripts/port-legacy-html.mjs <page.html> "<selector>" [more selectors...] > out.tsx.txt
 * Selectors: tag, #id, .class or tag.class (first match).
 *
 * What it does: class → className, for → htmlFor, inline style strings → style objects, SVG/React
 * attribute casing, form values → defaultValue/defaultChecked, HTML comments → JSX comments,
 * whitespace kept HTML-equivalent ({" "} where HTML would render a space), base64 data URIs replaced
 * by a /public path placeholder, and internal links rewritten with the ROUTES map below.
 * The output still needs a human pass (event handlers, <Link>, components); it is not imported directly.
 */
import { readFile } from "node:fs/promises";
import { parse } from "parse5";

import { resolveLegacyHref } from "../lib/routes.ts";

// Relative asset paths (images, PDFs, video) the converted markup still references. Copy each one to
// web/public/<same path> — the converter rewrites them to "/<same path>". Printed at the end (stderr).
const assets = new Set();
// Inline event attributes (onclick="…") are dropped from the JSX — they can't work in React. Listed at the end.
const inlineHandlers = new Set();

const [file, ...selectors] = process.argv.slice(2);
const doc = parse(await readFile(file, "utf8"));

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const ATTR = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength",
  minlength: "minLength", autocomplete: "autoComplete", autofocus: "autoFocus", allowfullscreen: "allowFullScreen",
  referrerpolicy: "referrerPolicy", crossorigin: "crossOrigin", srcset: "srcSet", colspan: "colSpan",
  rowspan: "rowSpan", enctype: "encType", novalidate: "noValidate", playsinline: "playsInline",
  frameborder: "frameBorder", datetime: "dateTime", fetchpriority: "fetchPriority", inputmode: "inputMode",
  "accept-charset": "acceptCharset", "http-equiv": "httpEquiv", spellcheck: "spellCheck",
};
const BOOL = new Set(["required", "disabled", "checked", "selected", "multiple", "autoplay", "muted", "loop", "controls",
  "playsinline", "allowfullscreen", "hidden", "open", "readonly", "novalidate", "autofocus", "defer", "async"]);

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const q = (s) => JSON.stringify(s);

function styleObject(css) {
  const out = [];
  for (const decl of css.split(/;(?![^(]*\))/)) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith("--") ? q(prop) : /^-ms-/.test(prop) ? camel(prop.slice(1)) : camel(prop.replace(/^-(webkit|moz)-/, (m, v) => v[0].toUpperCase() + v.slice(1) + "-")).replace(/^([A-Z])/, (m) => m);
    out.push(`${key}: ${q(val)}`);
  }
  return `{{ ${out.join(", ")} }}`;
}

function mapHref(v) {
  const route = resolveLegacyHref(v);
  if (route !== null) return route;
  return mapAsset(v);
}

// "assets/x.png" or "../brochures/a.pdf" → "/assets/x.png" (file must be copied to web/public/ with the same path)
function mapAsset(v) {
  if (/^(?:[a-z][a-z0-9+.-]*:|#|\/|data:)/i.test(v) || !v.trim()) return v;
  const clean = v.replace(/^(\.\.?\/)+/, "");
  assets.add(clean.split(/[?#]/)[0]);
  return "/" + clean;
}

function attrs(node, tag) {
  const out = [];
  for (const { name, value } of node.attrs) {
    let key = ATTR[name] ?? (name.startsWith("data-") || name.startsWith("aria-") ? name : name.includes("-") || name.includes(":") ? camel(name.replace(":", "-")) : name);
    if (name === "style") { out.push(`style=${styleObject(value)}`); continue; }
    if (/^on[a-z]+$/.test(name)) { inlineHandlers.add(`${tag} ${name}="${value.slice(0, 60)}"`); continue; } // must become React handlers
    if (tag === "input" && name === "value" && !/hidden|submit|button/.test(node.attrs.find((a) => a.name === "type")?.value ?? "")) key = "defaultValue";
    if (tag === "input" && name === "checked") { out.push("defaultChecked"); continue; }
    if (tag === "option" && name === "selected") continue; // handled on <select>
    let v = value;
    if (/^data:[a-z]+\/[\w+.-]+;base64,/.test(v)) v = "/__BASE64_IMAGE__";
    if (name === "href") v = mapHref(v);
    else if (name === "src" || name === "poster" || (name === "data" && tag === "object")) v = mapAsset(v);
    if (BOOL.has(name) && (v === "" || v === name)) { out.push(ATTR[name] ?? key); continue; }
    // React types these as numbers
    if (/^(tabIndex|rows|cols|colSpan|rowSpan|maxLength|minLength|size|span|start)$/.test(key) && /^-?\d+$/.test(v.trim())) {
      out.push(`${key}={${v.trim()}}`);
      continue;
    }
    out.push(`${key}=${/["\\\n]/.test(v) || /[{}]/.test(v) ? `{${q(v)}}` : `"${v}"`}`);
  }
  if (tag === "select") {
    const sel = node.childNodes.find((c) => c.tagName === "option" && c.attrs.some((a) => a.name === "selected"));
    if (sel) out.push(`defaultValue=${q(sel.attrs.find((a) => a.name === "value")?.value ?? text(sel))}`);
  }
  return out.length ? " " + out.join(" ") : "";
}
const text = (n) => (n.childNodes ?? []).map((c) => (c.nodeName === "#text" ? c.value : text(c))).join("");

function jsxText(raw, pre) {
  if (pre) return `{${q(raw)}}`;
  const s = raw.replace(/[ \t\n\r\f]+/g, " ");
  if (s === " ") return `{" "}`;
  const lead = s.startsWith(" "), trail = s.endsWith(" ");
  const core = s.trim();
  const body = /[{}<>&]/.test(core) ? `{${q(core)}}` : core;
  return (lead ? `{" "}` : "") + body + (trail ? `{" "}` : "");
}

function render(node, depth, pre = false) {
  const pad = "  ".repeat(depth);
  if (node.nodeName === "#text") {
    if (!/\S/.test(node.value) && !/\n/.test(node.value) && !pre) return pad + `{" "}`;
    if (!/\S/.test(node.value) && !pre) return null; // newline-only whitespace between blocks: see note below
    return pad + jsxText(node.value, pre);
  }
  if (node.nodeName === "#comment") {
    const t = node.data.trim().replace(/\*\//g, "* /");
    return t ? `${pad}{/* ${t} */}` : null;
  }
  const tag = node.tagName;
  if (tag === "script" || tag === "style") return `${pad}{/* TODO: <${tag}${node.attrs.find((a) => a.name === "id") ? " id=" + node.attrs.find((a) => a.name === "id").value : ""}> ported separately */}`;
  const jsxTag = tag === "a" && isRoute(node) ? "Link" : tag;
  const open = `<${jsxTag}${attrs(node, tag)}`;
  if (VOID.has(tag)) return `${pad}${open} />`;
  const kids = tag === "template" ? node.content.childNodes : node.childNodes;
  const isPre = pre || tag === "pre" || tag === "textarea";
  if (tag === "textarea") {
    const t = text(node);
    return `${pad}${open}${t ? ` defaultValue=${q(t)}` : ""} />`;
  }
  const inner = renderChildren(kids, depth + 1, isPre);
  if (!inner.length) return `${pad}${open}></${jsxTag}>`;
  const oneLine = inner.length === 1 && inner[0].trim().length < 90 && !inner[0].includes("\n");
  if (oneLine) return `${pad}${open}>${inner[0].trim()}</${jsxTag}>`;
  return `${pad}${open}>\n${inner.join("\n")}\n${pad}</${jsxTag}>`;
}

// internal page links become next/link <Link>; hash links and sub-apps stay <a>
function isRoute(node) {
  const href = node.attrs.find((a) => a.name === "href")?.value;
  if (!href) return false;
  const v = resolveLegacyHref(href);
  // Links to the homepage stay plain <a> (full load): its CSS names fonts other pages self-host.
  return v !== null && !v.startsWith("/#") && v !== "/";
}

// Whitespace-only text that contains a newline renders as one space in HTML when it sits between inline
// content. JSX drops it, so keep it as {" "} whenever a neighbour is text or an inline element.
const INLINE = new Set(["a", "span", "strong", "em", "b", "i", "q", "s", "small", "img", "br", "code", "kbd", "var", "samp", "cite", "dfn", "time", "data", "label", "sup", "sub", "abbr", "u", "mark", "del", "ins", "button", "input", "select", "textarea", "svg", "picture", "video", "audio", "iframe", "canvas", "object", "output", "meter", "progress", "wbr", "bdi", "bdo", "ruby"]);
function renderChildren(kids, depth, pre) {
  const out = [];
  kids.forEach((k, i) => {
    if (k.nodeName === "#text" && !/\S/.test(k.value) && !pre) {
      const prev = kids[i - 1], next = kids[i + 1];
      const inlineNeighbour = (n) => n && (n.nodeName === "#text" || INLINE.has(n.tagName));
      if (inlineNeighbour(prev) && inlineNeighbour(next)) out.push("  ".repeat(depth) + `{" "}`);
      return;
    }
    const r = render(k, depth, pre);
    if (r !== null) out.push(r);
  });
  return out;
}

function find(node, sel) {
  const m = sel.match(/^([a-z0-9-]*)(?:#([\w-]+))?(?:\.([\w-]+))?$/i);
  const test = (n) => n.tagName && (!m[1] || n.tagName === m[1]) && (!m[2] || n.attrs.some((a) => a.name === "id" && a.value === m[2])) && (!m[3] || n.attrs.some((a) => a.name === "class" && a.value.split(/\s+/).includes(m[3])));
  const stack = [node];
  while (stack.length) {
    const n = stack.shift();
    if (test(n)) return n;
    stack.unshift(...(n.content?.childNodes ?? n.childNodes ?? []));
  }
  return null;
}

if (selectors[0] === "--head") {
  printHead();
  process.exit(0);
}

// --children <selector> [--skip "sel1,sel2,…"]: print the children of one element (e.g. body) as sibling JSX,
// leaving out <script>/<style>/<link>/<noscript> and any child matching a skip selector (shared chrome).
if (selectors[0] === "--children") {
  const parent = find(doc, selectors[1]);
  const skipArg = selectors.indexOf("--skip");
  const skips = skipArg > -1 ? selectors[skipArg + 1].split(",").map((s) => s.trim()).filter(Boolean) : [];
  const matchesSkip = (n) => skips.some((sel) => {
    const m = sel.match(/^([a-z0-9-]*)(?:#([\w-]+))?(?:\.([\w-]+))?(?:\[href="([^"]+)"\])?$/i);
    if (!m) return false;
    return (!m[1] || n.tagName === m[1]) &&
      (!m[2] || n.attrs.some((a) => a.name === "id" && a.value === m[2])) &&
      (!m[3] || n.attrs.some((a) => a.name === "class" && a.value.split(/\s+/).includes(m[3]))) &&
      (!m[4] || n.attrs.some((a) => a.name === "href" && a.value === m[4]));
  });
  const kids = (parent?.childNodes ?? []).filter(
    (n) => n.nodeName === "#comment" || (n.tagName && !["script", "style", "link", "noscript", "template"].includes(n.tagName) && !matchesSkip(n)),
  );
  const skippedComments = new Set();
  // drop comments that only label skipped chrome (the comment right before a skipped element)
  (parent?.childNodes ?? []).forEach((n, i, all) => {
    if (n.nodeName !== "#comment") return;
    let j = i + 1;
    while (all[j] && all[j].nodeName === "#text") j++;
    if (all[j] && all[j].tagName && (matchesSkip(all[j]) || ["script", "style"].includes(all[j].tagName))) skippedComments.add(n);
  });
  for (const n of kids) {
    if (skippedComments.has(n)) continue;
    const r = render(n, 0);
    if (r !== null) console.log(r);
  }
}

for (const sel of selectors[0]?.startsWith("--") ? [] : selectors) {
  const n = find(doc, sel);
  if (!n) { console.error("not found:", sel); continue; }
  console.log(`// ── ${sel} ──`);
  console.log(render(n, 0));
  console.log();
}

if (inlineHandlers.size)
  console.error("Inline handlers dropped — re-implement them in a client component:\n  " + [...inlineHandlers].join("\n  "));
if (assets.size) console.error("Assets to copy into web/public/:\n  " + [...assets].join("\n  "));

// --head: draft of the Next.js metadata export. Prints the old <head> as comments: title, every meta,
// canonical/icon links, Google Fonts URL, external scripts, and the raw JSON-LD to copy word for word.
function printHead() {
  const head = find(doc, "head");
  for (const n of head.childNodes) {
    if (!n.tagName) continue;
    const a = Object.fromEntries(n.attrs.map((x) => [x.name, x.value]));
    if (n.tagName === "title") console.log("// title:", JSON.stringify(text(n)));
    if (n.tagName === "meta" && !a.charset) console.log("// meta", JSON.stringify(a));
    if (n.tagName === "link" && /canonical|icon|apple-touch-icon|alternate|manifest/.test(a.rel ?? ""))
      console.log("// link", JSON.stringify({ ...a, href: /^data:/.test(a.href ?? "") ? "(base64 data URI)" : a.href }));
    if (n.tagName === "link" && /fonts\.googleapis/.test(a.href ?? "")) console.log("// Google Fonts:", a.href);
    if (n.tagName === "script" && a.src) console.log("// External script in <head>:", a.src);
    if (n.tagName === "script" && a.type === "application/ld+json")
      console.log("// JSON-LD (copy word for word into a String.raw template):\n" + text(n).trim());
  }
}
