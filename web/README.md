# ORIGENNT — Next.js site (`web/`)

The new origennt.com, built with Next.js (App Router) + TypeScript, being migrated page by page from the
static HTML in the repo root. Plan and status: [`docs/MIGRATION_PLAN.md`](../docs/MIGRATION_PLAN.md).
Everything is tested locally; nothing is deployed until Phase 6.

## Run it

```bash
cd web
npm install
cp .env.example .env.local   # then fill WEB3FORMS_KEY (and Razorpay TEST keys if you need payments)
npm run dev                  # http://localhost:3000
npm run build && npm run start   # production build
```

Old site for side-by-side comparison: `node scripts/serve-legacy.mjs` → http://localhost:5600/index.html

## Layout

| Path | What |
| --- | --- |
| `app/layout.tsx` | `<html>`, `<body>`, PageLoader (every page) |
| `app/(site)/` | Pages with the homepage header + footer (`layout.tsx`); the homepage is `app/(site)/page.tsx`, sections in `_home/sections/` |
| `app/(sidebar)/<route>/` | Pages with the dark left sidebar (each renders `SidebarShell`) |
| `app/(standalone)/<route>/` | Pages with their own one-off navigation |
| `app/offers` + `app/api/offers/*` | Offers page (Phase 5, legacy island, below; no seal loader) and its Razorpay order/verify APIs |
| `components/legacy/` | `LegacyIsland` (renders a ported sub-app page) + `LegacyScripts` (runs its old scripts after hydration) |

LAUNCHPAD and HR are **separate apps** next to this one: `../web-launchpad` (launchpad.origennt.com) and
`../web-hr` (hr.origennt.com), each with its own README. Their porting configs live in their own `scripts/legacy/`
and use this folder's tools.
| `components/layout/` | `SiteHeader` + `MobileNav`, `SiteFooter`, `PageLoader` (seal loader), `SidebarShell` |
| `components/ui/Reveal.tsx` | `RevealObserver` (adds `visible` to `.reveal` on scroll) and `<Reveal>` |
| `components/forms/EnquiryForm.tsx` | Web3Forms form (key from `WEB3FORMS_KEY`, see `lib/web3forms.ts`) |
| `components/integrations/` | `RazorpayButton` (checkout.js loaded on click), `ZohoSalesIQ` |
| `app/api/razorpay/{order,verify}` | Order creation from the server price list (`lib/razorpay/catalog.ts`) and signature check. Test keys only |
| `lib/routes.ts` | Every old `.html` file → new URL (`legacyRoutes`), used by the tools and future redirects |
| `lib/fonts/` | `next/font`, one file per font + weight set — opt in per page (see `lib/fonts/README.md`) |
| `styles/tokens.css` | Site-wide CSS custom properties |
| `scripts/` | Porting tools (below) |

## Porting a legacy page

Sidebar pages: `node scripts/scaffold-page.mjs <old>.html` does steps 1–2 and lists what's left.
Full agent brief: `docs/migration/PORTING_BRIEF.md`. Record every page in `docs/MIGRATION_LOG.md`.

Manual steps (homepage-style and standalone pages):

1. **CSS** — don't hand-convert. Add a config like `scripts/legacy/index.port.json` and run
   `node scripts/port-legacy-css.mjs scripts/legacy/<page>.port.json`. It copies every `<style>` block in
   order into `page.module.css`, scoped with a zero-specificity `:where(html:has(.MARKER))` prefix and
   `:global()` class names, so the cascade is exactly the old one. Put `className={s.MARKER}` on the page's
   `<main>`. If the old page loaded the Tailwind CDN, capture its injected `<style>` from the live old page
   (see `scripts/legacy/tailwind-cdn-index.css`) and add it via `insert` — it changes `.container` widths.
   Never edit generated CSS by hand; re-run the script.
2. **Markup** — `node scripts/port-legacy-html.mjs ../<page>.html "main#main" > draft.txt` gives JSX
   (className, style objects, HTML-equivalent whitespace, `<Link>` for routes in `lib/routes.ts`).
   Split it into section components; static sections stay server components.
3. **Scripts** — anything that changes text/content becomes a `"use client"` component with state
   (see `ProfilePicker`, `CapabilityStudio`). Class/style-only effects go in a small effects component
   (see `app/_home/HomeEffects.tsx`). Never `innerHTML` React-rendered nodes.
4. **Head** — copy title/meta/OG/JSON-LD word for word into `metadata` (absolute URLs; there's no
   `metadataBase` on purpose — it strips the trailing slash from `https://origennt.com/`).
5. **Check** at 375 / 768 / 1440 px against the old page (`npm run build && npm run start`, old site on 5600).

## Sub-app pages (legacy islands, Phase 5)

`offers` here, and the pages of `../web-launchpad` and `../web-hr`, keep their old markup and scripts unchanged
(decision D14):

1. `node scripts/port-legacy-island.mjs scripts/legacy/<page>.island.json` → `app/<route>/_legacy/island.ts`
   (body markup, scripts in order, head tags, JSON-LD; base64 images extracted). URL changes go in the config's
   `replace` list; each must match the expected number of times or the tool fails.
2. CSS: `node scripts/port-legacy-css.mjs scripts/legacy/<page>.port.json` (linked stylesheets via `insert`).
3. The page renders `<LegacyIsland id=… island={island} className={marker + font variables} />`.

For another app, run the tools from that app's folder with its configs, e.g. in `../web-hr`:
`node ../web/scripts/port-legacy-island.mjs scripts/legacy/hr.island.json`.
