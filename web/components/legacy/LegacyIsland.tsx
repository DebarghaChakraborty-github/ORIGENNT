import LegacyScripts, { type LegacyScript } from "./LegacyScripts";

export type Island = {
  title: string;
  viewport: string;
  headTags: { tag: "meta" | "link"; attrs: Record<string, string> }[];
  bodyClass: string;
  beforePaint: string;
  html: string;
  scripts: LegacyScript[];
  jsonLd: string[];
};

// HTML attribute names → React prop names (the rest are the same in both).
const PROP: Record<string, string> = {
  "http-equiv": "httpEquiv",
  hreflang: "hrefLang",
  crossorigin: "crossOrigin",
  itemprop: "itemProp",
  referrerpolicy: "referrerPolicy",
};
const props = (attrs: Record<string, string>) =>
  Object.fromEntries(Object.entries(attrs).map(([k, v]) => [PROP[k] ?? k, v]));

/**
 * Renders a page ported with scripts/port-legacy-island.mjs (decision D14): the old <head> tags verbatim
 * (React hoists <meta>/<link> into <head>), JSON-LD, the old head scripts (inline, before first paint), the
 * old <body> markup byte-for-byte, and then the old scripts via <LegacyScripts>.
 * `className` goes on a `display: contents` wrapper, so it carries the CSS Module marker and font variables
 * without adding a box (the old markup's layout is unchanged).
 */
export default function LegacyIsland({ id, island, className }: { id: string; island: Island; className: string }) {
  return (
    <>
      {island.headTags.map(({ tag, attrs }, i) =>
        tag === "meta" ? <meta key={i} {...props(attrs)} /> : <link key={i} {...props(attrs)} />,
      )}
      {island.jsonLd.map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
      {island.beforePaint ? <script dangerouslySetInnerHTML={{ __html: island.beforePaint }} /> : null}
      <div className={className} style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: island.html }} />
      <LegacyScripts id={id} scripts={island.scripts} />
    </>
  );
}
