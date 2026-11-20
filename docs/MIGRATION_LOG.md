# ORIGENNT — Migration log (static HTML → Next.js)

The running record of the migration: **where every old file went, what changed, and why.** Updated at the end of
every phase (and whenever a decision changes something). Read with:
- `docs/MIGRATION_PLAN.md` — the plan and phase status
- `docs/migration/legacy-inventory.md` — read-only snapshot of every old file and every page's SEO tags (generated)
- `web/README.md` — how the new app is organised and how pages are ported

Status words: **Migrated** (built and checked against the old page at 375/768/1440 px) · **In progress** ·
**Planned** (phase not started) · **Kept** (stays as-is outside `web/`) · **Dropped** (with the reason).

---

## 1. Structure: before → after

**Before** — static site served from the repo root by Vercel:
```
/ (repo root)
├─ 40 *.html pages, each with its own inline <style> blocks (1–39 per page) and inline <script>s
├─ assets/page-loader.js, assets/origennt_seal.png …   shared loader + images
├─ script.js, styles.css                               legacy shared files (styles.css linked by 0 pages)
├─ *.pdf, brochures/, hero-background-video.mp4, favicon.png
├─ launchpad/  offers/  ORIGENNT-HR/  api/             sub-apps and serverless functions
└─ vercel.json, CNAME, robots.txt, sitemap.xml
```

**After** — Next.js App Router app in `web/` (old files untouched until cutover):
```
web/
├─ app/
│  ├─ layout.tsx                 <html>, <body>, seal loader (every page)
│  ├─ (site)/                    pages that had the homepage header + footer
│  │  ├─ layout.tsx              SiteHeader + SiteFooter
│  │  ├─ page.tsx, page.module.css, _home/   the homepage
│  ├─ (sidebar)/<route>/         pages that had the dark left sidebar (SidebarShell inside the page)
│  ├─ (standalone)/<route>/      pages with one-off chrome
│  ├─ api/razorpay/{order,verify}/route.ts
│  └─ not-found.tsx, globals.css
├─ components/  layout/ (SiteHeader, MobileNav, SiteFooter, PageLoader, SidebarShell) · ui/ (Reveal)
│               forms/ (EnquiryForm) · integrations/ (RazorpayButton, ZohoSalesIQ)
├─ lib/         routes.ts (old file → new URL), site.ts, events.ts, web3forms.ts, razorpay/*, fonts/*
├─ styles/      tokens.css
├─ public/      images, video, seal, icons (copied from the old site)
├─ scripts/     porting tools + per-page port configs (scripts/legacy/*.port.json)
└─ types/       css.d.ts
```
Route groups `(site)`, `(sidebar)`, `(standalone)` don't appear in URLs; they only decide which navigation a page gets.

### How each kind of old code was carried over
| Old | New | Notes |
| --- | --- | --- |
| Inline `<style>` blocks (all of them, in order) | `page.module.css` next to the page, **generated** by `web/scripts/port-legacy-css.mjs` | Rules kept verbatim and in order; scoped with a zero-specificity `:where(html:has(.marker))` prefix so the cascade is unchanged. Never hand-edited. |
| Tailwind Play CDN `<script>` (9 pages, no utilities used) | Its injected stylesheet, captured from the live old page, inserted at the same cascade point | `web/scripts/legacy/tailwind-cdn-index.css` (homepage, includes `.container`), `tailwind-cdn-preflight.css` (others). The CDN script itself is gone. |
| Page markup | `page.tsx` (+ section components), drafted by `web/scripts/port-legacy-html.mjs` | Same classes, ids and DOM order. |
| Inline scripts that change content | `"use client"` components with React state | e.g. homepage `ProfilePicker`, `CapabilityStudio`, … |
| Inline scripts that only toggle classes/styles | small effects components (`useEffect`) | e.g. `app/(site)/_home/HomeEffects.tsx` |
| `assets/page-loader.js` + `#orx-page-loader` CSS | `components/layout/PageLoader.tsx` (+ generated module) | Rendered once in the root layout. |
| Homepage header / mobile menu / footer | `SiteHeader`, `MobileNav`, `SiteFooter` | Used by the `(site)` group. |
| ~10 hand-copied versions of the left sidebar (29 pages) | `components/layout/SidebarShell.tsx` | One canonical menu; see Decision D2 and §4. |
| `.reveal` → `visible` / `vis` observer snippet (37 pages) | `components/ui/Reveal.tsx` (`RevealObserver`) | |
| Web3Forms `<form>` with hard-coded key | `components/forms/EnquiryForm.tsx` + `WEB3FORMS_KEY` env | Same native POST by default. |
| Razorpay checkout snippets (14 pages, client-side amounts) | `RazorpayButton` + `/api/razorpay/order` (server price list) + `/api/razorpay/verify` | Wired per page in Phase 3. Test keys only. |
| Google Fonts `<link>` | `web/lib/fonts/<font>.ts` (self-hosted via `next/font`), one file per weight set | Opt-in per page; see `web/lib/fonts/README.md`. |
| `CONFIG` object (WhatsApp, socials) | `web/lib/site.ts` | |
| Base64 images inside HTML | files in `web/public/` | |
| `<head>` title/meta/OG/JSON-LD | `metadata` export + JSON-LD `<script>` per page | Copied word for word. |

---

## 2. Decisions

| # | Date | Decision | Effect |
| --- | --- | --- | --- |
| D1 | 2026-11-20 | Next.js App Router + TypeScript strict, CSS Modules (no Tailwind), built in `web/`, nothing pushed/deployed until Phase 6 | — |
| D2 | 2026-11-20 | **Keep the sidebar navigation** on the 29 sidebar pages (instead of switching them to the homepage header). Build it once as `SidebarShell` with one canonical menu; unify menus later as a separate design step | Pages keep their look; menu items/contact block now identical on all sidebar pages |
| D3 | 2026-11-20 | **Keep both insights pages**: `insights.html` → `/insights`, `insight.html` → `/insight` | Two routes |
| D4 | 2026-11-20 | **Clean URLs** (`/about`), with permanent redirects from every old `*.html` URL added before go-live | Redirect list = `legacyRoutes` in `web/lib/routes.ts` |
| D5 | 2026-11-20 | `management-c.html` → `/what-is-management-consulting`; `management-consulting_.html` and the never-existing `management-consulting.html` → `/management-consulting` (plan §6) | Fixes 12 broken links |
| D6 | 2026-11-20 | Google Analytics (`G-PBCDJ7Y3JQ`) is loaded only on the pages that had it (9 of 40), via shared `components/integrations/GoogleAnalytics.tsx` | Open question for go-live: load it site-wide? |
| — | open | Step 0 still open: `growth` vs `growth_v2`, `web_digital` vs `web_digital_v2`, `contact` vs `contact_us` vs `enquiry`; unlinked `studio` / `brand-book` / `founders_circle`; sub-apps merge; sitemap | Both versions of each pair currently map to one route in `lib/routes.ts` |

---

## 3. Page map (every old HTML file)

| Old file | New URL | New location (`web/…`) | Phase | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| index.html | `/` | `app/(site)/page.tsx` + `_home/` | 1 | **Migrated** | See §5 Phase 1 |
| about.html | `/about` | `app/(sidebar)/about/` | 2 | **Migrated** | Reference sidebar page; only change = canonical sidebar |
| services.html | `/services` | `app/(sidebar)/services/` | 2 | **Migrated** | Filter tabs + search + live count → `ServiceFilters` (class toggles on the 173 server-rendered cards) |
| strategy.html | `/strategy` | `app/(sidebar)/strategy/` | 2 | **Migrated** | No extra scripts; favicon link copied |
| our-approach.html | `/our-approach` | `app/(sidebar)/our-approach/` | 2 | **Migrated** | Tabs/accordions/FAQ → `ApproachInteractions` (delegated class toggles); ROI calculator → `RoiCalculator` (React state); bar charts animate on scroll |
| organizational-design.html | `/organizational-design` | `app/(sidebar)/organizational-design/` | 2 | **Migrated** | `Carousel` (state, swipe), `Numbers` (count-up), `ChartEffects` (bars, donut) |
| privacy-policy.html | `/privacy-policy` | `app/(sidebar)/privacy-policy/` | 2 | **Migrated** | Sticky in-page nav scroll-spy → `StickyNavSpy` |
| terms-of-use.html | `/terms-of-use` | `app/(sidebar)/terms-of-use/` | 2 | **Migrated** | In-page TOC scroll-spy + offset smooth scroll → `TermsEffects`; Google Analytics → shared `GoogleAnalytics` (D6) |
| insights.html | `/insights` | `app/(standalone)/insights/` | 2 | **Migrated** | D3. Standalone topbar; effects → `InsightsEffects`; head favicon (base64 SVG) → `public/images/insights/favicon.svg` |
| insight.html | `/insight` | `app/(sidebar)/insight/` | 2 | **Migrated** | D3. Article data → `_data/articles.ts`; reader modal, filters/search/load-more, write form, sparkline → React components in `_components/` |
| management-c.html | `/what-is-management-consulting` | `app/(sidebar)/what-is-management-consulting/` | 2 | **Migrated** | D5; Tailwind preflight; Inter; JSON-LD word for word; "How it works" tabs → `HowItWorks`; bars → `ComparisonBars` |
| talent-acquisition.html | `/talent-acquisition` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| executive-search.html | `/executive-search` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| payroll-compliance.html | `/payroll-compliance` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| hr-analytics.html | `/hr-analytics` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| learning-development.html | `/learning-development` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| change-management.html | `/change-management` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| audit-solutions.html | `/audit-solutions` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| services-for-business.html | `/services-for-business` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| internship.html | `/internship` | `app/(sidebar)/…` | 3 | Planned | Razorpay, JSON-LD |
| campus.html | `/campus` | `app/(sidebar)/…` | 3 | Planned | |
| campus-ambassador.html | `/campus-ambassador` | `app/(standalone)/…` | 3 | Planned | Own chrome |
| growth.html | `/growth` | `app/(sidebar)/…` | 3 | Planned | Step 0 |
| growth_v2.html | `/growth` (tentative) | — | 3 | Planned | Step 0: one of growth/growth_v2 |
| business-registration.html | `/business-registration` | `app/(sidebar)/…` | 3 | Planned | Razorpay |
| growth-leak-audit.html | `/growth-leak-audit` | `app/(sidebar)/…` | 3 | Planned | Razorpay + Web3Forms |
| management-consulting_.html | `/management-consulting` | `app/(sidebar)/…` | 3 | Planned | D5; Chart.js |
| affiliate.html | `/affiliate` | `app/(sidebar)/…` | 3 | Planned | Chart.js |
| contact.html | `/contact` | `app/(sidebar)/…` | 3 | Planned | Three.js, Web3Forms; Step 0 |
| web_digital_v2.html | `/web-digital` | `app/(sidebar)/…` | 3 | Planned | Step 0 |
| web_digital.html | `/web-digital` (tentative) | — | 3 | Planned | Step 0 |
| careers.html | `/careers` | `app/(site)/careers/` | 4 | Planned | Homepage header |
| origennt_partner_program.html | `/partner-program` | `app/(site)/partner-program/` | 4 | Planned | Homepage header |
| gci.html | `/global-consulting-index` | `app/(site)/…` | 4 | Planned | Homepage header |
| enquiry.html | `/enquiry` | `app/(site)/enquiry/` | 4 | Planned | Homepage header; Step 0 |
| contact_us.html | `/contact-us` | `app/(site)/contact-us/` | 4 | Planned | Homepage header; Step 0 |
| founders_circle.html | `/founders-circle` | `app/(standalone)/…` | 4 | Planned | Step 0 (unlinked) |
| studio.html | `/studio` | `app/(standalone)/…` | 4 | Planned | Step 0 (unlinked) |
| brand-book.html | `/brand-book` | `app/(standalone)/…` | 4 | Planned | Step 0 (unlinked) |
| google9f84cde3f0341212.html | same path | `public/google9f84cde3f0341212.html` | 6 | Planned | Search Console verification file, copied as-is |

Sub-apps (`launchpad/`, `offers/`, `ORIGENNT-HR/`, `api/hr.js`) → Phase 5 (decision pending).
Config (`vercel.json`, `CNAME`, `robots.txt`, `sitemap.xml`) → Phase 6 (`next.config.ts`, `app/robots.ts`, `app/sitemap.ts`).

---

## 4. Asset map (old file → `web/public/`)

| Old | New | Phase | How |
| --- | --- | --- | --- |
| `assets/origennt_seal.png` | `public/origennt_seal.png` | 1 | copied byte-for-byte |
| `favicon.png` | `public/favicon.png` | 1 | copied |
| `hero-background-video.mp4` | `public/hero-background-video.mp4` | 1 | copied (not used by the homepage markup) |
| index.html base64 #0/#1 (favicon, apple-touch-icon, identical) | `public/origennt-icon-64.png` | 1 | extracted |
| index.html base64 #2/#3 (header/footer logo, identical) | `public/origennt-logo.png` | 1 | extracted |

| insights.html base64 favicon (SVG data URI) | `public/images/insights/favicon.svg` | 2 | decoded |

Phase 2 pages otherwise use only hot-linked Unsplash images and `public/favicon.png` (already copied in Phase 1).

---

## 5. Change log by phase

### Phase 1 — foundations + homepage (done, approved 2026-11-20; commits fff43b6, 37b4e9e)
- Scaffolded `web/` (Next.js 16.4.6, React 19.3, TypeScript strict, Turbopack, ESLint).
- Built shared code (see §1 table). Homepage rebuilt from `index.html`:
  - 28 style blocks + the Tailwind CDN stylesheet → `app/(site)/page.module.css` (generated, ~300 KB).
  - Markup split into 26 section components in `app/(site)/_home/sections/`; 8 interactive widgets became React
    state components; class/style effects in `HomeEffects.tsx`; festive widget `FestiveWidget.tsx`.
  - Head copied word for word into `metadata`; JSON-LD in `_home/jsonLd.ts`.
- Checked at 375/768/1440 px: identical page heights and section positions; ≤0.017% pixels differ (image smoothing).
- **Behaviour changes vs old homepage:** none intended. Not 1:1: logo/seal served resized by `next/image`
  (smoother edges); the loader only runs on full page loads, not on in-app navigation.
- **Kept as-is:** 68 px horizontal overflow at 1440 px (old bug reproduced); Unsplash hot-linked photos; Zoho chat.

### Phase 2 — simple pages (done, approved 2026-11-21; commit 1e8bfd0)
- Navigation restructured into route groups (`(site)`, `(sidebar)`, `(standalone)`); root layout now renders only
  the loader. Homepage moved to `app/(site)/` (URL unchanged).
- New shared: `SidebarShell`, extended `lib/routes.ts` (all 40 old files → new URLs, `resolveLegacyHref`),
  fonts split into `lib/fonts/*` with exact per-page weights (Outfit 300–600 and 300–700, DM Sans/Mono,
  Playfair, Inter 300/400/600–900), `scripts/scaffold-sidebar-page.mjs`, converter `--head` mode and asset rewriting.
- Sidebar consolidation (D2): canonical menu = the most common old version (11 of 29 pages): Consulting / HR
  Practice / Programs / Company, contact "Bhubaneswar, Odisha · origennt@gmail.com · CIN U70200OD2025PTC051453".
  "Our Approach" added under Company. Pages whose old sidebar showed "Plot No. 247, Infocity Area … hq@origennt.com"
  (3 pages) now show the canonical contact block. The active item scrolls into view in the (now longer) menu.
- 10 pages migrated (table §3) by four Sonnet agents from `docs/migration/PORTING_BRIEF.md` + `scripts/scaffold-sidebar-page.mjs`;
  lead review: production build, ESLint, interaction checks in the browser, and old-vs-new screenshots.
- **Check results (375 / 768 / 1440 px):** every page has the identical page height and page width as the old one;
  pixel differences 0–0.09%, all explained: the consolidated sidebar menu (1440 px), scrolling tickers caught at a
  different moment, image/font anti-aliasing. Old horizontal-overflow bugs on /terms-of-use (375 px) and /insights
  (375 and 768 px) are reproduced as-is.
- **Interactions checked:** services filter tabs + search; organisational-design carousel and counters; our-approach
  methodology tabs, accordions (same open/close behaviour as old) and ROI calculator; how-it-works tabs; insight
  reader modal; terms scroll-spy; reveal-on-scroll everywhere.
- **Not 1:1 (by design):** sidebar menu = canonical menu (D2); inline `onclick=`/`oninput=` handlers became React
  handlers; the /insight reader modal now sits after the sidebar in the DOM (fixed-position, no visual change);
  /insight's article grid is server-rendered instead of filled by JS (same output); terms-of-use and insights anchor
  scripts no longer throw on `href="#"`.
- **Fonts:** pages self-host Outfit/Libre Baskerville/Inter/Playfair/DM Sans/DM Mono with the old weights. Small
  superset where next/font can't express the exact set: Libre Baskerville italic 700, DM Mono italic 400/500, DM Sans
  full weight range (not used by the pages' CSS).
- Shared additions during review: `GoogleAnalytics` component, converter drops inline `on*` attributes and lists
  them, ESLint exemptions for ported markup, `(sidebar)` home links are deliberate full page loads.

---

## 6. Old bugs found (fixed or reproduced)

| Where | Bug | What we did |
| --- | --- | --- |
| 12 nav/footer links | pointed to `management-consulting.html`, which never existed | Now `/management-consulting` (D5) |
| Sidebar on ~10 pages | links to `services/*.html` (folder never existed) | Canonical sidebar links to real routes |
| index.html | 68 px horizontal scroll at 1440 px | Reproduced (visual parity); fix later if wanted |
| careers.html, origennt_partner_program.html | JS errors on null elements (plan §2) | To handle in Phase 4 |
| terms-of-use.html, insights.html | smooth-scroll script threw on `href="#"` | New components guard it (browser default jump to top) |
| insights.html | "Execution Diagnostic" button links to a placeholder `https://forms.gle/YOUR_GFORM_ID` | **Kept — needs the real Google Form URL** |
| insight.html | write form says "minimum 200 words" but checks 100 characters; "What makes this different" field is never sent; filter counts (28/12/9/…) are static while 8 articles exist | Kept as-is (content decisions) |
| Canonical / og:url tags (several pages) | point at URLs that don't exist (e.g. management-c → `/management-consulting.html`, contact_us → `/contact.html`, partner program → `/partner-programme/`) | Copied word for word for now; **Phase 6 must rewrite every canonical/og:url to the new clean URL** |
