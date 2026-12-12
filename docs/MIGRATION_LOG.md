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
│  ├─ offers/                    Phase 5 offers page (legacy island, D14), no seal loader
│  ├─ api/razorpay/{order,verify}/route.ts
│  ├─ api/offers/{create-order,verify-payment}/route.ts   Phase 5
│  └─ not-found.tsx, globals.css
├─ components/  layout/ (SiteHeader, MobileNav, SiteFooter, PageLoader, SidebarShell) · ui/ (Reveal)
│               forms/ (EnquiryForm) · integrations/ (RazorpayButton, ZohoSalesIQ) · legacy/ (LegacyIsland, LegacyScripts)
├─ lib/         routes.ts (old file → new URL), site.ts, events.ts, web3forms.ts, razorpay/*, fonts/*,
│               offers/ (price list)
├─ styles/      tokens.css
├─ public/      images, video, seal, icons (copied from the old site)
├─ scripts/     porting tools + per-page port configs (scripts/legacy/*.port.json)
└─ types/       css.d.ts
```
Route groups `(site)`, `(sidebar)`, `(standalone)` don't appear in URLs; they only decide which navigation a page gets.
Since Phase 5 the seal loader is rendered by those three group layouts (and the 404 page), not by the root layout,
so the offers page, which never had it, doesn't get it (D18).

**Separate apps next to `web/` (Phase 5, D13):** `web-launchpad/` (launchpad.origennt.com) and `web-hr/`
(hr.origennt.com), each its own Next.js + TypeScript app and Vercel project, with the same URLs as before:
```
web-launchpad/  app/page.tsx (the page) · app/api/<create-order|verify-payment|razorpay-webhook|reminders|
                reminder-optout|resume|health>/route.ts · lib/server.ts, lib/catalogue.json · public/ (old files, same URLs)
web-hr/         app/page.tsx (dashboard at / and /index.html) · app/login/page.tsx (/login.html) ·
                app/api/auth/<login|logout|session>, app/api/hr · lib/session.ts · proxy.ts (login guard)
```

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
| **Sub-app pages** (launchpad, offers, HR login + dashboard) | "Legacy island" (D14): `scripts/port-legacy-island.mjs` → `_legacy/island.ts` (old body markup verbatim, old scripts, old head tags), rendered by `components/legacy/LegacyIsland.tsx`; CSS (inline `<style>` or the linked `login.css`/`index.css`) via `port-legacy-css.mjs` | Old scripts run unchanged after hydration (`LegacyScripts`); every path change is a counted replacement in `scripts/legacy/<page>.island.json` |
| **Serverless functions** (`launchpad/api/*.js`, `offers/api/*.js`, `ORIGENNT-HR/api/**/*.js`) `web/app/api/offers/*`, `web-launchpad/app/api/*`, `web-hr/app/api/*` (`route.ts`, same paths as before in the two separate apps) + their `lib/` | Line-by-line TypeScript ports: same checks, messages, status codes, cookie flags, `no-store`; webhook signature on the raw body |
| Headers in `launchpad/vercel.json`, `ORIGENNT-HR/vercel.json` | `headers()` in `web-launchpad/next.config.ts`, `web-hr/next.config.ts` | |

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
| D7 | 2026-11-21 | **Keep every page exactly as deployed** — duplicates and unlinked pages included (growth + growth_v2, web_digital + web_digital_v2, contact + contact_us + enquiry, studio, brand-book, founders_circle); prune later | Literal clean URLs: `/growth-v2`, `/web-digital`, `/web-digital-v2` |
| D8 | 2026-11-21 | **Razorpay left as deployed** (client-side checkout, same amounts/options) — revisit later. Only change: the key ID moves from the page source to `NEXT_PUBLIC_RAZORPAY_KEY_ID`; left empty locally so no live payment can happen while testing, set to the live key at go-live | `lib/legacy-razorpay.ts`, `LegacyRazorpayScript`; server flow (`RazorpayButton`, `/api/razorpay/*`) kept for later |
| D9 | 2026-11-21 | `/insights` "Apply via Google Form" link left **blank** (was a placeholder URL); later a real form or a DB-backed form | `site.diagnosticFormUrl` in `lib/site.ts` |
| D10 | 2026-11-21 | The 5 other pages with the homepage-style header use the shared `SiteHeader`/`SiteFooter` (their copies only differed in some in-page links that pointed to sections that don't exist on those pages) | Header links go to homepage sections (`/#services`) everywhere |
| D11 | 2026-11-22 | **Each page loads only its own CSS** (`experimental.cssChunking: { type: "graph", requestCost: 0 }` in `next.config.ts`). The default merged other pages' font files into shared chunks, so names like "Outfit" — which several old pages used *without* loading the font — suddenly resolved and changed their look | A few more CSS requests per page; no cross-page leakage |
| D12 | 2026-11-22 | Shared component CSS (SiteHeader/SiteFooter/PageLoader modules) is **confined to the component's own elements**. Before, the header module's `.primary-button` rules also restyled buttons in the body of other homepage-style pages (seen on /global-consulting-index) | `port-legacy-css.mjs` region outputs now scope every rule to the region roots (zero specificity change); homepage CSS unchanged |
| D13 | 2026-12-01, **revised 2026-12-05** | Sub-apps: first merged into this app (2026-12-01); then, on your decision of 2026-12-05, **LAUNCHPAD and HR are kept as separate apps and separate Vercel projects on their own sub-domains**, each ported to Next.js + TypeScript: `web-launchpad/` (launchpad.origennt.com) and `web-hr/` (hr.origennt.com). **Offers stays in this app** (`/offers`, it lives on origennt.com). Both separate apps keep every old URL and API path (`/api/create-order`, `/login.html`, `/api/auth/session`, …) | Three Vercel projects as today; no sub-domain routing needed; the Razorpay webhook URL and reminder-email links don't change |
| D14 | 2026-12-01 | Sub-app pages ported as **legacy islands**: the old `<body>` markup is kept byte for byte and the old scripts run unchanged after hydration. They are imperative payment/HR apps that build most of their UI with `innerHTML`, so running the deployed code is the exact-behaviour guarantee. In the separate apps the old URLs are kept, so **no script is changed at all**; replacements (counted, in the `*.island.json` configs) are only for paths that would otherwise break. CSS and fonts as for every other page | React conversion of these pages can come later, page by page |
| D15 | 2026-12-01 | **Root `api/hr.js` not ported.** The live HR backend is `ORIGENNT-HR/api/hr.js` (session-checked, on hr.origennt.com). The root one has no login check, a hard-coded Apps Script URL, forwards only GET, and nothing calls it | `/api/hr` = the session-checked proxy. ⚠ The root file is still deployed on the current site (§6) |
| D16 | 2026-12-01 | **The HR dashboard needs a session on the server** (`web-hr/proxy.ts` checks the cookie on `/` and `/index.html` and redirects to `/login.html`). The old dashboard HTML was served to anyone and its script then sent logged-out visitors to `/login.html` | Same outcome for visitors; nothing of the dashboard is sent without a session |
| D17 | 2026-12-01 | Sub-app payment routes read the Razorpay keys through `razorpayConfig()`: **live keys need `RAZORPAY_ALLOW_LIVE=true`** (Phase 1 rule); test keys work as before. Offers' `razorpay` npm SDK replaced by the same REST calls (`lib/razorpay/rest.ts`, no new dependency) | Set `RAZORPAY_ALLOW_LIVE=true` together with the live keys at go-live |
| D18 | 2026-12-01 | Seal loader moved from the root layout into the `(site)`/`(sidebar)`/`(standalone)` layouts + 404 page; it now remembers it has run, so it shows once per full page load as before | No visible change on the 39 pages; the offers page has no loader, as before |
| D19 | 2026-12-05 | Old links to pages that **never existed** (typos such as `terms.html`, `approach.html`, `affiliates.html`, `origennt-growth.html`, `web-digital-services`) now **301 to the obvious existing page** (`deadLinkRedirects` in `lib/routes.ts`). The links in the pages stay as they were | No more dead ends from those links |
| D20 | 2026-12-05 | **Go-live SEO (Phase 6, local part):** every page's canonical (and `og:url`, where the page has one) is its new clean URL (several old ones pointed at non-existent or other pages); `/sitemap.xml` generated from the real routes (40 URLs, replaces the hand-written one with ~130 URLs); `/robots.txt` as before; every old `*.html` URL → 301 to its new URL; old PDFs/images not referenced by any page but publicly linkable (`company_profile.pdf`, `brochures/Web_Digital_Brochure.pdf`, `assets/origennt_seal.png`, `assets/career_advice.webp`, `origennt_logo.png`) copied to the same URLs; the launchpad security headers apply site-wide | Titles, descriptions, OG, robots and JSON-LD otherwise unchanged (checked against the old pages) |
| D21 | 2026-12-05 | **Layout fixes on top of the legacy CSS** (your request: "alignment issues all over the pages"). Until now old layout bugs were reproduced on purpose (D7, "exactly as deployed"); they are now fixed. Fixes are hand-written files in `web/scripts/legacy/fixes/*.css`, appended after a page's legacy CSS by `port-legacy-css.mjs` (`"insert": [{ "atEnd": true, … }]`), scoped like every legacy rule; the generated CSS is still never edited by hand. What changed: header dropdowns centred on the header (were hanging off the page); no page scrolls sideways any more at 375/768/1440 px; management-consulting got a phone/tablet layout (it had none) | Pages look the same on desktop; on phones/tablets nothing sticks out or scrolls sideways |
| D22 | 2026-12-12 | **Form submissions saved in Supabase** (your request). Every website form keeps emailing through Web3Forms exactly as before; in addition a copy goes to `POST /api/forms` (`web/app/api/forms/route.ts`, browser helper `web/lib/forms/save.ts`), which inserts into `public.form_submissions` in the launchpad Supabase project (`web/supabase/form_submissions.sql`, RLS on, server key only). Env: `SUPABASE_URL`, `SUPABASE_SECRET_KEY`; without them the route accepts and ignores. Also: `one_to_one.html` (added on GitHub main on 2026-12-12) is served unchanged from `web/public/one_to_one.html`, plus the same Supabase copy of its booking form. HR (`web-hr`) is not going to be deployed: unused | Customers see no difference; enquiries are now also stored |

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
| talent-acquisition.html | `/talent-acquisition` | `app/(sidebar)/talent-acquisition/` | 3 | **Migrated** | Razorpay modal (D8; old page used the placeholder key, kept) → `RzpModal`; fee calculator → `FeeCalculator`; tabs/FAQ/carousel → `TalentEffects` |
| executive-search.html | `/executive-search` | `app/(sidebar)/executive-search/` | 3 | **Migrated** | Tailwind preflight; role-brief builder → `BriefBuilder`; pipeline canvas, sector tabs, carousel → `SearchEffects`; Razorpay (D8); 2 meta descriptions (both emitted) |
| payroll-compliance.html | `/payroll-compliance` | `app/(sidebar)/payroll-compliance/` | 3 | **Migrated** | Razorpay (D8; placeholder key kept); payroll calculator → `PayrollCalculator`; tabs/FAQ/charts → `PayrollEffects` |
| hr-analytics.html | `/hr-analytics` | `app/(sidebar)/hr-analytics/` | 3 | **Migrated** | Canvas charts, attrition estimator, carousel, add-on calculator, Razorpay modal (D8) → `HrAnalyticsEffects` + shared `(sidebar)/_shared/hrServicePageCommon.ts` |
| learning-development.html | `/learning-development` | `app/(sidebar)/learning-development/` | 3 | **Migrated** | TNA radar, catalogue filters, ROI calculator, skills-gap tabs, Razorpay (D8) → `LearningDevelopmentEffects` + shared helper |
| change-management.html | `/change-management` | `app/(sidebar)/change-management/` | 3 | **Migrated** | Readiness diagnostic gauge, cost estimator, Razorpay (D8) → `ChangeManagementEffects` + shared helper |
| audit-solutions.html | `/audit-solutions` | `app/(sidebar)/audit-solutions/` | 3 | **Migrated** | Tabs/FAQ/carousel/ROI → `AuditEffects`; 32 pay buttons → `AuditRzpModal` (D8) |
| services-for-business.html | `/services-for-business` | `app/(sidebar)/services-for-business/` | 3 | **Migrated** | Tailwind preflight; GA; brochure + Razorpay modals → `ServicesModals`; charts/tabs → `ServicesEffects`. Old page never loaded checkout.js (pay crashed) — now loads it like the others |
| internship.html | `/internship` | `app/(standalone)/internship/` | 3 | **Migrated** | Own chrome → `(standalone)`; JSON-LD; domain filter/search/sort/drawer, FAQ, accordion, Razorpay (D8) → `InternshipEffects`, `InternshipRzpModal` |
| campus.html | `/campus` | `app/(sidebar)/campus/` | 3 | **Migrated** | Charts, tabs, FAQ, carousel → `CampusEffects`; WhatsApp enquiry buttons → `EnquiryButtons` |
| campus-ambassador.html | `/campus-ambassador` | `app/(standalone)/campus-ambassador/` | 3 | **Migrated** | GA; application form → `CampusForm` (validation + WhatsApp, as before); effects → `CampusEffects`; brochure PDF copied |
| growth.html | `/growth` | `app/(sidebar)/growth/` | 3 | **Migrated** | Razorpay modal (D8) → `RzpModal`/`OpenRzpButton`; revenue calculator; canvas chart → `GrowthEffects`; brochure PDF copied |
| growth_v2.html | `/growth-v2` | `app/(sidebar)/growth-v2/` | 3 | **Migrated** | D7. Same as /growth + `GcxTabs` and extra pricing buttons |
| business-registration.html | `/business-registration` | `app/(sidebar)/business-registration/` | 3 | **Migrated** | GA; advisor quiz → `BrAdvisor`; Razorpay modal (D8) → `BrRzpModal`; tabs/FAQ/compare → `BrInteractions` |
| growth-leak-audit.html | `/growth-leak-audit` | `app/(sidebar)/growth-leak-audit/` | 3 | **Migrated** | 4-step audit app → `AuditApp` (incl. browser-side AI call that never worked — kept); Razorpay (D8); Web3Forms via fetch (key from env) |
| management-consulting_.html | `/management-consulting` | `app/(sidebar)/management-consulting/` | 3 | **Migrated** | D5; Tailwind preflight; Chart.js 4.4.1 → `BenchmarkChart`; calculator, booking modal (D8), AI chat (never worked — kept), discovery form |
| affiliate.html | `/affiliate` | `app/(sidebar)/affiliate/` | 3 | **Migrated** | GA; Tailwind preflight; Chart.js 4.4.1 charts → `AffiliateEffects`; earnings calculator → `AffiliateCalculator`; brochure PDF copied |
| contact.html | `/contact` | `app/(sidebar)/contact/` | 3 | **Migrated** | Three.js r128 globe → `EarthScene`; Web3Forms form (fetch, key from env) → `ContactForm`; visit counter; Google Maps iframes |
| web_digital_v2.html | `/web-digital-v2` | `app/(sidebar)/web-digital-v2/` | 3 | **Migrated** | D7; particle canvas, count-ups, ROI slider, upsell bot, charts, map, modals; old enquiry form used placeholder Web3Forms key `YOUR_WEB3FORMS_KEY` — kept (needs decision) |
| web_digital.html | `/web-digital` | `app/(sidebar)/web-digital/` | 3 | **Migrated** | D7; `<nav class="sidebar">` variant (SidebarShell `sb-overlay`/`mobile-open`); Chart.js 4.4.0, Leaflet 1.9.4; services/cart/lead/enquiry/payment flow → `DigitalProvider`; prototype builder; Razorpay (D8); 4 Web3Forms posts |
| careers.html | `/careers` | `app/(site)/careers/` | 4 | **Migrated** | D10; 13 sections in `_sections/`; application form → `CareerApplicationForm` (old page POSTed every application twice — now once); count-ups, cursor, slideshow → `CareersEffects`; 4 JSON-LD blocks |
| origennt_partner_program.html | `/partner-program` | `app/(site)/partner-program/` | 4 | **Migrated** | D10; own Tailwind capture; 9 sections; application form (AJAX Web3Forms), slideshow, cookie consent (Zoho loads only after consent, as before). Old main script crashed (no #mobileMenu) — mobile menu/search now work via shared header |
| gci.html | `/global-consulting-index` | `app/(site)/global-consulting-index/` | 4 | **Migrated** | D10; 7 sections; index profile form, score/report panels, evidence workbook → React state (`GciContext`); old runtime-injected CSS → `scripts/legacy/global-consulting-index.runtime.css` |
| enquiry.html | `/enquiry` | `app/(site)/enquiry/` | 4 | **Migrated** | D10; homepage Tailwind capture; contact form (AJAX Web3Forms + hCaptcha), cookie preferences, hero slideshow; Zoho |
| contact_us.html | `/contact-us` | `app/(site)/contact-us/` | 4 | **Migrated** | D10; homepage Tailwind capture; contact form (AJAX Web3Forms + hCaptcha), cookie preferences, hero slideshow, Calendar/Maps embeds; Zoho |
| founders_circle.html | `/founders-circle` | `app/(standalone)/founders-circle/` | 4 | **Migrated** | D7; 12 sections; nav, orbit experience, counters, checkout dialog (D8; calls `/api/founders-circle/*`, which never existed — same "not configured" toast as live); icons/logos extracted |
| studio.html | `/studio` | `app/(standalone)/studio/` | 4 | **Migrated** | D7; 237 KB script → `_data/*` (51 themes, templates) + `StudioEngine` + `StudioApp`; download export kept working; logo extracted |
| brand-book.html | `/brand-book` | `app/(standalone)/brand-book/` | 4 | **Migrated** | D7; reveal/glow/nav effects → `BrandBookEffects`; logo extracted; brand-book PDF + page images copied |
| google9f84cde3f0341212.html | same path | `public/google9f84cde3f0341212.html` | 3 | **Migrated** | Search Console verification file, copied byte-for-byte |

| launchpad/index.html | `https://launchpad.origennt.com/` (same) | `web-launchpad/app/page.tsx` | 5 | **Migrated** | Separate app (D13). D14 island, script unchanged; head (50 tags + JSON-LD) verbatim; 3 base64 images extracted to `/images/`; fonts Plus Jakarta Sans 400–800 + Caveat 600 |
| offers/index.html | `/offers` | `web/app/offers/` | 5 | **Migrated** | D14 island, no changes needed (it already called `/api/offers/*`, which now exist) |
| ORIGENNT-HR/login.html (+ login.js, login.css) | `https://hr.origennt.com/login.html` (same; also `/login`) | `web-hr/app/login/` | 5 | **Migrated** | Separate app (D13). D14 island, login.js unchanged; fonts Inter 400–800 + Libre Baskerville 400/700 |
| ORIGENNT-HR/index.html (+ index.js, index.css) | `https://hr.origennt.com/` and `/index.html` (same) | `web-hr/app/page.tsx` | 5 | **Migrated** | Separate app (D13). D14 island, index.js unchanged; D16 login guard; body class `hr-app` set before first paint |

Sub-app server code (Phase 5):

| Old function | New route | Notes |
| --- | --- | --- |
| launchpad/api/_lib.js, api/catalogue | `web-launchpad/lib/server.ts`, `lib/catalogue.json` | file renamed to `.json` (old bug, §6) |
| launchpad/api/create-order.js | `web-launchpad/app/api/create-order/route.ts` | prices from the server catalogue/programmes only |
| launchpad/api/verify-payment.js | `web-launchpad/app/api/verify-payment/route.ts` | signature, then Razorpay order + payment must match the draft and be captured |
| launchpad/api/razorpay-webhook.js | `web-launchpad/app/api/razorpay-webhook/route.ts` | HMAC on the raw body (`request.arrayBuffer()`) before parsing |
| launchpad/api/reminders.js | `web-launchpad/app/api/reminders/route.ts` | Bearer `CRON_SECRET` (compare now timing-safe, same results); Resend; called by Supabase pg_cron |
| launchpad/api/resume.js, reminder-optout.js, health.js | `web-launchpad/app/api/{resume,reminder-optout,health}/route.ts` | opt-out keeps `Referrer-Policy: no-referrer` |
| offers/api/create-order.js, verify-payment.js, catalog.js | `web/app/api/offers/{create-order,verify-payment}/route.ts`, `web/lib/offers/catalog.ts` | catalog.js was a data module, not an endpoint |
| ORIGENNT-HR/api/_lib/session.js | `web-hr/lib/session.ts` | same cookie, token format and flags: old and new cookies are interchangeable (tested both ways) |
| ORIGENNT-HR/api/auth/{login,logout,session}.js | `web-hr/app/api/auth/{login,logout,session}/route.ts` | same paths and responses (`redirect: "/index.html"`) |
| ORIGENNT-HR/api/hr.js | `web-hr/app/api/hr/route.ts` | session-checked Apps Script proxy with signed identity |
| api/hr.js (root) | — | **Not ported** (D15) |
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

| `BRAND BOOK ORIGENNT.pdf`, `brand-book-cover.jpg`, `brand-book-page-04/05/07.jpg` | `public/` (same names) | 4 | copied |
| brand-book.html base64 logo (×2, identical) | `public/images/brand-book/origennt-logo.png` | 4 | extracted |
| `campus-ambassador_web.pdf` | `public/campus-ambassador_web.pdf` | 3 | copied |
| `brochures/growth_broc.pdf` | `public/brochures/growth_broc.pdf` | 3 | copied |
| `affiliate_brochure.pdf` | `public/affiliate_brochure.pdf` | 3 | copied |
| studio.html base64 logo (in script) | `public/images/studio/origennt-logo.png` | 4 | extracted |
| founders_circle.html base64 icons (48/32/16/180) + 2 logos | `public/images/founders-circle/*` | 4 | extracted |
| careers / gci / enquiry / contact_us / partner-program base64 icons + logos | — | 4 | byte-identical to `origennt-icon-64.png` / `origennt-logo.png`, reused |
| `google9f84cde3f0341212.html` | `public/google9f84cde3f0341212.html` | 3 | copied |

| `launchpad/favicon.png`, `apple-touch-icon.png`, `og-image.png`, `robots.txt`, `sitemap.xml`, `llms.txt` | `web-launchpad/public/` (same names, same URLs) | 5 | copied |
| launchpad/index.html base64 images (5, 3 unique) | `web-launchpad/public/images/<hash>.webp` | 5 | extracted by `port-legacy-island.mjs` |
| `offers/assets/**` | `public/offers/assets/**` (same URLs) | 5 | copied (readme.md files left out) |
| `company_profile.pdf`, `brochures/Web_Digital_Brochure.pdf`, `assets/origennt_seal.png`, `assets/career_advice.webp`, `origennt_logo.png` | `public/` (same paths) | 6 | copied so their old public URLs keep working (D20) |
| `robots.txt`, `sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` | 6 | generated (D20) |

All other images on the old pages are hot-linked (Unsplash, simpleicons, Google Maps/Calendar) and stay as they are.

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
  Playfair, Inter 300/400/600–900), `scripts/scaffold-page.mjs`, converter `--head` mode and asset rewriting.
- Sidebar consolidation (D2): canonical menu = the most common old version (11 of 29 pages): Consulting / HR
  Practice / Programs / Company, contact "Bhubaneswar, Odisha · origennt@gmail.com · CIN U70200OD2025PTC051453".
  "Our Approach" added under Company. Pages whose old sidebar showed "Plot No. 247, Infocity Area … hq@origennt.com"
  (3 pages) now show the canonical contact block. The active item scrolls into view in the (now longer) menu.
- 10 pages migrated (table §3) by four Sonnet agents from `docs/migration/PORTING_BRIEF.md` + `scripts/scaffold-page.mjs`;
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

### Phases 3 + 4 — all remaining pages (done, approved 2026-12-05; commit 9058e0e)
- **28 pages migrated** (20 service/sidebar pages, 4 homepage-style pages, 4 standalone pages) by 12 agents
  (6 Sonnet for standard pages, 6 Opus for the complex/heavy ones) from `docs/migration/PORTING_BRIEF.md` +
  `scripts/scaffold-page.mjs` (now handles all three page families). Decisions D7–D12 (§2).
- **Shared additions:** `LegacyRazorpayScript` + `lib/legacy-razorpay.ts` (D8), `useExternalScript` (Chart.js
  4.4.0/4.4.1, Leaflet 1.9.4, Three.js r128 from the exact old CDN URLs), `Web3FormsClient` (hCaptcha client),
  `GoogleAnalytics`, more font files (Outfit 300–900, Cormorant, DM Sans italic, DM Serif Display, Space Grotesk,
  IBM Plex Mono, Fraunces, Playfair 600–700), `SidebarShell` options (`sb-overlay`/`mobile-open` variant for the
  web-digital pages; `hamburger={false}`/`overlay="none"` for /management-consulting, which had neither),
  `(sidebar)/_shared/hrServicePageCommon.ts`, `site.diagnosticFormUrl` (D9).
- **Fixed during review:** shared header/footer CSS leaking into page bodies (D12); other pages' fonts leaking via
  shared CSS chunks (D11); shared header/footer CSS stepping aside on pages that carry their own copy
  (`data-legacy-chrome` on the 6 homepage-style pages); legacy comparison server refused `web_*.html` files.
- **Check results (375 / 768 / 1440 px, production build, every page re-run after the fixes):**
  - 33 of the 39 pages: identical page height and width at all three widths; 0–0.6 % of pixels differ (font/image
    smoothing, sliders and tickers caught at a different moment).
  - /careers, /partner-program, /global-consulting-index, /enquiry, /contact-us: identical at 768 and 1440 px;
    **25–29 px taller at 375 px** — the shared footer (D10) has the homepage's extra "Become a Partner" link, which
    adds a line when the footer stacks on phones.
  - /web-digital-v2 at 1440 px: 1.9 % in the charts in full-page screenshots only; measured live, chart and
    canvas sizes are identical to the old page (Chart.js re-renders when the screenshot tool resizes the window).
  - Old horizontal-scroll bugs are reproduced where the old page had them (e.g. several pages at 375 px).
- **Not tested end to end:** payments (no keys locally, D8), real form submissions (would send real emails /
  WhatsApp messages), hCaptcha after client-side navigation.

### Phase 5 — sub-apps and APIs (done, approved 2026-12-05; commits a9ba900, 8886a3c)
- **Before building:** a Haiku agent listed every env var and outside service the sub-apps use (now in
  `web/.env.example`), and read-only checks of the live sites showed: `launchpad.origennt.com`, `origennt.com/offers/`
  and `hr.origennt.com` serve exactly the repo files; every launchpad API except `/api/health` crashes; the offers
  APIs return 404; `hr.origennt.com` runs the session-checked `ORIGENNT-HR/api/hr.js` (§6).
- **Decisions D13–D18** (§2). D13 was revised on 2026-12-05: LAUNCHPAD and HR are **separate apps**
  (`web-launchpad/`, `web-hr/`, their own Vercel projects and sub-domains); offers is in `web/`.
- **Pages:** `web-launchpad` `/`; `web-hr` `/` (+ `/index.html`) and `/login.html`; `web` `/offers` (table §3). New tool
  `web/scripts/port-legacy-island.mjs` (configs in each app's `scripts/legacy/*.island.json`) and components
  `LegacyIsland` / `LegacyScripts` (a copy in each app). `port-legacy-css.mjs` can now insert an external stylesheet
  into a page that has no `<style>` blocks (HR).
- **APIs:** 13 route handlers at their old paths (table §3); `web-hr/proxy.ts` (Next 16's name for middleware)
  guards the dashboard; each app's `next.config.ts` carries its old `vercel.json` headers (launchpad security headers
  + 1-day cache on og-image/favicon + `/index.html` → `/`; HR `no-store` + `Cross-Origin-Opener-Policy` + the
  `/index.html`, `/login.html` names).
- **Not changed:** Razorpay webhook URL, Supabase, Resend, the pg_cron job, Apps Script, the domains. At go-live each
  sub-app's Vercel project only needs its root directory switched to `web-launchpad` / `web-hr`, with the same env
  vars (same `CRON_SECRET` and `HR_SESSION_SECRET`) plus `RAZORPAY_ALLOW_LIVE=true` for launchpad.
- **Check results (production build, Edge, 375 / 768 / 1440 px, old site on :5600):**
  - offers and the HR dashboard (after logging in through the new login page): identical page size, **0 %** pixels differ at all widths.
  - launchpad: identical at 375 and 768 (0 %). At 1440 a straight full-page screenshot was 455 px shorter: the old
    page's own CSS (`section{content-visibility:auto;contain-intrinsic-size:auto 900px}`) uses a 900 px placeholder
    for sections not painted yet, and one section had been painted in one run but not the other. After scrolling
    through both pages (every section painted): identical heights and **0 %** difference at all three widths.
  - HR login: identical size; 0.2–0.8 % of pixels = text smoothing of the self-hosted fonts (same as earlier phases).
  - Same console errors on both sides (the Vercel speed-insights script 404s locally; offers' card photos, see §6;
    the HR login's session check now gets 401 from the real API instead of 404).
- **API tests (61/61 passed)** against `next start` with a local stand-in for Apps Script and Supabase (no real
  service contacted; Razorpay never called): validation paths of every route; bad/good checkout signatures;
  webhook rejected without a signature and when signed over re-serialised JSON instead of the raw body, accepted over
  the raw body, amount mismatch rejected, other events ignored; reminders Bearer check; resume/opt-out link
  signatures; HR login (wrong/empty/ok), exact cookie flags, `no-store`, session, tampered/expired/foreign-secret
  cookies, dashboard blocked when logged out, proxy reserved-parameter stripping + signed identity, logout clears the
  cookie; old sub-domain URLs (`launchpad.origennt.com/api/razorpay-webhook`, `/api/reminder-optout`,
  `hr.origennt.com/`, `/login.html`, `/api/auth/session`). Cookies issued by the old `session.js` are accepted by
  the new code and the other way round.
- **Browser flows:** HR login form → dashboard → logout → dashboard redirects to login. Offers and launchpad checkout
  from the page's own code with Razorpay's checkout.js replaced by a stub: the page calls the new create-order and
  verify-payment routes, verify rejects the forged payment, and the page shows the same message as before.
- **Local test kit (committed):** `scripts/mock-backends.mjs` + the "Local testing" block of `.env.example` in
  `web-launchpad/` and `web-hr/`.
- **Re-checked after the split (2026-12-05):** all three apps build, `tsc` and ESLint clean; the 61 API tests and
  the visual comparison re-run against the three apps with the same results (launchpad additionally logs a MIME
  warning for the speed-insights script that 404s locally, because it now sends the old `nosniff` header).
- **Not tested:** a real (test-mode) Razorpay payment, because no Razorpay test keys are configured locally; real
  Supabase, Resend or Apps Script calls.

### Phase 6 — go-live preparation, local part (done 2026-12-05; nothing pushed or deployed)
- **Redirects:** every old URL (41: the 39 pages, the never-existing `management-consulting.html`, `offers/index.html`)
  answers **301** to its new clean URL; 9 old dead links (typos) 301 to the obvious page (D19).
- **SEO (D20):** canonical on every page = its clean URL (and `og:url` where present); `/sitemap.xml` generated
  from the real routes (40 URLs, all 200); `/robots.txt` same rules as before; the Search Console file still at
  `/google9f84cde3f0341212.html`. Old public PDFs/images copied to the same URLs.
- **Security headers site-wide:** `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`,
  `Permissions-Policy` (from the old launchpad `vercel.json`; nothing on the site uses camera/microphone/geolocation).
- **Go-live checklist:** `docs/GO_LIVE.md` (local check, push, the three Vercel projects, Search Console, rollback,
  open choices).
- **Final QA (production build, Edge, old site on :5600):**
  - Redirects 41/41 + dead-link redirects OK. Crawl of every page's links and assets: the only dead reference left
    is the favicon `assets/origennt-logo-transparent.png` on /brand-book (404 on the live site too, §6).
  - Head tags old vs new for all 40 pages: title, description, OG title/image, robots and JSON-LD identical,
    except the known second description tag on /services-for-business (only the first is emitted); canonicals as
    intended (D20).
  - Every page at 375 / 768 / 1440 px after scrolling through it (lazy images and reveal effects loaded): identical
    page size, except /careers, /partner-program, /global-consulting-index, /enquiry, /contact-us at 375 (25–29 px
    taller, the shared footer, known since Phase 4); pixel differences 0–1 % everywhere (font/image smoothing,
    tickers and slideshows). No new JavaScript errors.
  - Sub-apps (`web-launchpad`, `web-hr`) re-checked in Phase 5 (61/61 API tests, visual 0 %).
  - Not done locally: Lighthouse (not installed), a real payment, real form submissions (would send real emails).

### Layout fixes (2026-12-05, decision D21)
- **Header "What We Do" / "Industries" / "About" dropdowns** (homepage, careers, partner-program, global-consulting-
  index, enquiry, contact-us): each 860 px panel was centred on its own button, so near the screen edges it hung out
  of the page (at 1280 px "What We Do" started 91 px off the left edge, "About" ended 71 px past the right edge);
  the hidden "About" panel also made those pages 55–77 px wider than the screen at 1440 px (the "68 px horizontal
  scroll" noted in Phase 1). Panels are now centred under the header: always inside the page (checked 1100–1920 px).
- **Sideways scrolling removed** (`fixes/sidebar-common.css` + page files): terms-of-use, talent-acquisition,
  payroll-compliance, audit-solutions, services-for-business, campus, growth, growth-v2, business-registration,
  affiliate, web-digital, web-digital-v2 (phones/tablets; web-digital also at 1440), insights (phones/tablets),
  campus-ambassador and studio (cut-off top-bar buttons). Causes: decorative backgrounds and scroll-reveal elements
  starting off to the side, tickers without clipping, tab/info strips that can't wrap (now swipeable), top bars too
  wide for phones (section links hidden below 640 px, the button stays), a giant watermark on insights.
- **management-consulting** had no phone/tablet layout: its 300 px sidebar always showed and the page was 1,204 px
  wide on phones. Now like the other sidebar pages below 1024 px (menu button + sidebar slides in, tested), and
  its grids stack into one column on phones.
- **Check:** scan of all 40 pages at 375/768/1440 px: page width = screen width everywhere. Remaining: the pulsing
  ring of the chat button on /web-digital-v2 is cut at the screen edge (no scrolling). Desktop (1440) comparison
  against the old pages for every changed page: identical heights, 0–0.6 % pixels (web-digital-v2 1.9 %, its charts,
  as before) — the fixes only act where something stuck out, plus phones/tablets.

---

## 6. Old bugs found (fixed or reproduced)

| Where | Bug | What we did |
| --- | --- | --- |
| 12 nav/footer links | pointed to `management-consulting.html`, which never existed | Now `/management-consulting` (D5) |
| Sidebar on ~10 pages | links to `services/*.html` (folder never existed) | Canonical sidebar links to real routes |
| index.html (and the 5 other homepage-style pages) | 68 px horizontal scroll at 1440 px — caused by the hidden "About" dropdown panel | **Fixed** (D21) |
| careers.html, origennt_partner_program.html | JS errors on null elements (plan §2) | To handle in Phase 4 |
| terms-of-use.html, insights.html | smooth-scroll script threw on `href="#"` | New components guard it (browser default jump to top) |
| insights.html | "Execution Diagnostic" button links to a placeholder `https://forms.gle/YOUR_GFORM_ID` | **Kept — needs the real Google Form URL** |
| insight.html | write form says "minimum 200 words" but checks 100 characters; "What makes this different" field is never sent; filter counts (28/12/9/…) are static while 8 articles exist | Kept as-is (content decisions) |
| Canonical / og:url tags (several pages) | point at URLs that don't exist (e.g. management-c → `/management-consulting.html`, contact_us → `/contact.html`, partner program → `/partner-programme/`); 4 pages' og:url pointed at the homepage | **Fixed in Phase 6** (D20): every page's canonical/og:url = its new clean URL |
| careers.html, gci.html | main script crashed at `selectService` (null element): solution finder, socials, Escape-closes-menu never ran | Only the parts that ran were ported; nothing crashes |
| origennt_partner_program.html | main script crashed (no `#mobileMenu`): hamburger and search did nothing | Shared header now provides a working mobile menu + search |
| careers.html | every application was POSTed **twice** (two racing submit handlers) | **Fixed** — posts once (deliberate deviation) |
| services-for-business.html | called `new Razorpay` without loading checkout.js → pay crashed | Loads it like the other pages (D8) |
| talent-acquisition.html, payroll-compliance.html | Razorpay key was the placeholder `YOUR_RAZORPAY_KEY_ID` → paid checkout never worked | Kept as deployed (D8) |
| web_digital_v2.html | enquiry form used placeholder Web3Forms key `YOUR_WEB3FORMS_KEY` but showed "sent" | Kept as deployed — **needs a decision** (one-line switch to the real key) |
| management-consulting_.html, growth-leak-audit.html | "AI" features call api.anthropic.com from the browser with no key → always fall back | Kept as deployed — **needs a decision** (server route or remove) |
| founders_circle.html | checkout calls `/api/founders-circle/*`, which never existed | Same "Payment setup is not configured" toast as live |
| campus-ambassador.html | form never posts anywhere; relies on the WhatsApp message | Kept |
| growth/growth_v2, affiliate, careers, business-registration, management-consulting_ | links to files that don't exist (`origennt-growth.html`, `approach.html`, `terms.html`, `affiliates.html`, `services-for-businesses.html`, `proprietorship-registration.html`, …) | Links kept; **Phase 6: those URLs now 301 to the obvious page** (D19) |
| studio.html | several small bugs in the downloaded HTML export and compare mode (see page notes) | Kept |
| executive-search.html, services-for-business.html | two `<meta name="description">` tags | Kept on executive-search; only the first is emitted on services-for-business |
| launchpad/api/_lib.js | requires `./catalogue.json`, but the file was committed as `catalogue` (no extension) → **every launchpad API except /api/health crashes on the live site** (checked 2026-12-01: 500 `FUNCTION_INVOCATION_FAILED`), so launchpad checkout cannot start | **Fixed** — `lib/launchpad/catalogue.json` |
| offers/index.html | calls `/api/offers/create-order` and `/api/offers/verify-payment`, but the functions sat at `offers/api/*.js` and were never served at those paths → **offers checkout never worked** (live: 404) | **Fixed** — the routes now exist (need Razorpay keys) |
| offers/index.html | offer-card photos point at `/assets/offers/durga-puja-0N.jpg` (404, also live); the `onerror` fallback shows the hero image instead | Kept as deployed (one-line fix: `/offers/assets/offers/…`) |
| api/hr.js (root) | **unauthenticated** proxy to the HR Apps Script that adds `HR_API_SECRET` to any request; still deployed with the current origennt.com site (not probed, it would hit the real HR backend) | Not ported (D15). **Recommend removing it from the live site now** |
| ORIGENNT-HR/index.js | on a 401 or network error away from hr.origennt.com it silently switches to built-in demo employees | Kept (HR stays on hr.origennt.com, D13) |
| ORIGENNT-HR dashboard | no logout button (the logout API exists, nothing calls it); login ignores "Keep me signed in" (always 8 h) | Kept as deployed |
| launchpad/api/reminders.js | Bearer token compared with `!==` (not timing-safe); reads at most 1000 drafts per run; reminders/expiry rely on database defaults for `checkout_started_at`/`expires_at` | Compare made timing-safe (same results); the rest kept |
| brand-book.html, ORIGENNT-HR pages | favicon `https://origennt.com/assets/origennt-logo-transparent.png` does not exist (404 live) | Kept (needs a decision: point at an existing logo) |
| ORIGENNT-HR/api/hr.js, auth/login.js | `HR_API_SECRET` is sent to Apps Script as a URL parameter (ends up in logs) | Kept (it is the Apps Script contract) |
