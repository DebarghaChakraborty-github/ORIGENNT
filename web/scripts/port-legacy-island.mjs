#!/usr/bin/env node
/*
 * port-legacy-island.mjs — ports a legacy sub-app page (launchpad, offers, ORIGENNT-HR) as a "legacy island":
 * the old <body> markup is kept byte-for-byte (rendered with dangerouslySetInnerHTML) and the old scripts run
 * unchanged after hydration (components/legacy/LegacyScripts.tsx). Used for the Phase 5 sub-apps, whose pages
 * are imperative apps (payments, HR) that render most of their UI with innerHTML — running the deployed code
 * itself is the exact-behaviour guarantee (decision D14 in docs/MIGRATION_LOG.md).
 *
 * Usage (from web/): node scripts/port-legacy-island.mjs scripts/legacy/<route>.island.json
 * Config (paths relative to the config file):
 *   {
 *     "html": "../../../launchpad/index.html",
 *     "out": "../../app/launchpad/_legacy/island.ts",
 *     "assetDir": "../../public/launchpad/images",   // base64 <img>/<link> data URIs in the markup are extracted here
 *     "assetUrl": "/launchpad/images",
 *     "replace": [ { "in": "markup" | "head" | "script:<n>" | "headInline", "from": "...", "to": "...", "count": 1 } ]
 *   }
 * Output module exports `island`: { title, viewport, headTags, bodyClass, beforePaint, html, scripts, jsonLd }.
 *   headTags     every <meta>/<link> of the old <head> in order (minus charset, viewport, stylesheets), verbatim
 *   beforePaint  inline head scripts (+ the body class) — rendered as an inline <script> before the markup so
 *                they run before first paint, as in the old <head>
 *   html         body markup without <script> elements
 *   scripts      external (src) and inline scripts, in document order (head first), run after hydration;
 *                local src files (index.js, login.js) are inlined as code
 *   jsonLd       raw text of every application/ld+json block
 * Every replacement must match exactly `count` times (default 1) or the tool fails — so a changed old file
 * can never be ported silently with a stale rewrite.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { basename, dirname, resolve, relative } from "node:path";
import { parse, serialize } from "parse5";

const cfgPath = resolve(process.argv[2] ?? "");
const cfg = JSON.parse(await readFile(cfgPath, "utf8"));
const base = dirname(cfgPath);
const rel = (p) => resolve(base, p);
const htmlPath = rel(cfg.html);
const source = await readFile(htmlPath, "utf8");
const doc = parse(source);

const find = (node, tag) => {
  for (const c of node.childNodes ?? []) {
    if (c.tagName === tag) return c;
    const hit = find(c, tag);
    if (hit) return hit;
  }
  return null;
};
const attr = (n, name) => n.attrs?.find((a) => a.name === name)?.value;
const text = (n) => (n.childNodes ?? []).map((t) => t.value ?? "").join("");

const head = find(doc, "head");
const body = find(doc, "body");
const jsonLd = [];
const headInline = [];
const scripts = []; // {src} | {name, code}
let inlineCount = 0;

async function takeScript(n, where) {
  const type = attr(n, "type");
  if (type === "application/ld+json") return jsonLd.push(text(n));
  const src = attr(n, "src");
  if (src) {
    if (/^(https?:)?\/\//.test(src) || src.startsWith("/")) return scripts.push({ src });
    const file = resolve(dirname(htmlPath), src);
    return scripts.push({ name: `${basename(dirname(htmlPath))}/${src}`, code: await readFile(file, "utf8") });
  }
  if (where === "head") return headInline.push(text(n));
  scripts.push({ name: `inline#${inlineCount++}`, code: text(n) });
}

const headTags = []; // meta/link in order, verbatim (React 19 hoists them into <head>)
let title = "";
let viewport = "";
const dropped = [];
for (const n of head.childNodes ?? []) {
  if (n.tagName === "script") await takeScript(n, "head");
  else if (n.tagName === "title") title = text(n);
  else if (n.tagName === "meta" || n.tagName === "link") {
    const a = Object.fromEntries(n.attrs.map((x) => [x.name, x.value]));
    if (a.charset) continue; // Next always emits utf-8
    if (a.name === "viewport") { viewport = a.content; continue; } // → page `viewport` export
    if (n.tagName === "link" && a.rel === "stylesheet") { dropped.push(a.href); continue; } // fonts → next/font, css → CSS Module
    headTags.push({ tag: n.tagName, attrs: a });
  }
}
// collect + strip body scripts (any depth)
async function strip(node) {
  const keep = [];
  for (const c of node.childNodes ?? []) {
    if (c.tagName === "script") {
      await takeScript(c, "body");
      continue;
    }
    if (c.childNodes) await strip(c.content ?? c);
    keep.push(c);
  }
  node.childNodes = keep;
}
await strip(body);

let html = serialize(body);

// base64 images in markup attributes → files
const assets = [];
if (cfg.assetDir) {
  const extOf = { png: "png", jpeg: "jpg", jpg: "jpg", webp: "webp", gif: "gif", "svg+xml": "svg", "x-icon": "ico" };
  html = await replaceAsync(html, /(src|href)="data:image\/([a-z+-]+);base64,([A-Za-z0-9+/=]+)"/g, async (m, a, type, b64) => {
    const buf = Buffer.from(b64, "base64");
    const name = createHash("sha1").update(buf).digest("hex").slice(0, 12) + "." + (extOf[type] ?? type);
    await mkdir(rel(cfg.assetDir), { recursive: true });
    await writeFile(resolve(rel(cfg.assetDir), name), buf);
    assets.push(name);
    return `${a}="${cfg.assetUrl}/${name}"`;
  });
}
async function replaceAsync(str, re, fn) {
  const jobs = [];
  str.replace(re, (...args) => jobs.push(fn(...args)));
  const out = await Promise.all(jobs);
  let i = 0;
  return str.replace(re, () => out[i++]);
}

// replacements
const targets = {
  markup: () => html,
  headInline: () => headInline.join("\n"),
};
for (const r of cfg.replace ?? []) {
  const count = r.count ?? 1;
  const apply = (s) => {
    const n = s.split(r.from).length - 1;
    if (n !== count) throw new Error(`replace ${JSON.stringify(r.from)} in ${r.in}: expected ${count}, found ${n}`);
    return s.split(r.from).join(r.to);
  };
  if (r.in === "markup") html = apply(html);
  else if (r.in === "head") {
    const json = apply(JSON.stringify(headTags));
    headTags.splice(0, headTags.length, ...JSON.parse(json));
  }
  else if (r.in === "headInline") headInline.splice(0, headInline.length, apply(targets.headInline()));
  else {
    const m = /^script:(.+)$/.exec(r.in);
    const s = m && scripts.find((x) => x.name === m[1]);
    if (!s || !("code" in s)) throw new Error(`unknown target ${r.in} (scripts: ${scripts.map((x) => x.name ?? x.src).join(", ")})`);
    s.code = apply(s.code);
  }
}

// relative URLs left in the markup (would resolve against the new route) — must be handled via `replace`
const relUrls = [...html.matchAll(/\s(?:src|href)="(?![a-z]+:|\/|#|\$\{)([^"]+)"/gi)].map((m) => m[1]);
if (relUrls.length) throw new Error("relative URLs in markup: " + [...new Set(relUrls)].join(", "));

const bodyClass = attr(body, "class") ?? "";
let beforePaint = headInline.join("\n");
if (bodyClass) beforePaint = `document.body.className=${JSON.stringify(bodyClass)};\n` + beforePaint;

const out = rel(cfg.out);
await mkdir(dirname(out), { recursive: true });
const banner = `// GENERATED by scripts/port-legacy-island.mjs from ${relative(dirname(out), htmlPath).replace(/\\/g, "/")} — do not edit.\n// Change the config (${relative(dirname(out), cfgPath).replace(/\\/g, "/")}) and re-run the tool.\n`;
const island = { title, viewport, headTags, bodyClass, beforePaint, html, scripts, jsonLd };
await writeFile(
  out,
  banner +
    `import type { LegacyScript } from "@/components/legacy/LegacyScripts";\n\n` +
    `export const island: {
  title: string;
  viewport: string;
  headTags: { tag: "meta" | "link"; attrs: Record<string, string> }[];
  bodyClass: string;
  beforePaint: string;
  html: string;
  scripts: LegacyScript[];
  jsonLd: string[];
} = ${JSON.stringify(island, null, 1)};\n`,
);

console.log(`island → ${relative(process.cwd(), out)}`);
console.log(`  markup ${(html.length / 1024).toFixed(1)} KB, ${scripts.length} scripts (${scripts.map((s) => s.src ?? s.name).join(", ")}), ${headInline.length} head inline, ${jsonLd.length} JSON-LD`);
if (bodyClass) console.log(`  body class: ${bodyClass}`);
console.log(`  head: title, ${headTags.length} meta/link tags, viewport "${viewport}"; dropped stylesheets: ${dropped.join(", ") || "none"}`);
const relHead = headTags.filter((t) => ["href", "content"].some((k) => t.attrs[k]?.startsWith("/") && !t.attrs[k].startsWith("//")));
if (relHead.length) console.log("  ! site-relative head URLs (check they exist in the new app): " + relHead.map((t) => t.attrs.href ?? t.attrs.content).join(", "));
if (assets.length) console.log(`  extracted ${assets.length} base64 images (${new Set(assets).size} unique) → ${cfg.assetUrl}/`);
const flags = [];
for (const s of scripts) if ("code" in s) for (const k of ["DOMContentLoaded", "window.onload", "addEventListener('load'", 'addEventListener("load"', "document.write"]) if (s.code.includes(k)) flags.push(`${s.name}: ${k}`);
if (flags.length) console.log("  ! check (handled by LegacyScripts shim): " + flags.join("; "));
