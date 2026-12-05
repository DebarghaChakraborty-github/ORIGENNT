# ORIGENNT — Next.js + TypeScript Migration Plan

Last updated: 2026-11-20 · Shared doc version: https://claude.ai/artifact/LVBTVFAfYjTT68YoyPD9ye

This file is the single brief for the migration. Every session that works on it should read this file first,
work on **one phase only**, and update the status table at the bottom before finishing.

---

## 1. Summary

- Migrate origennt.com from 39 hand-written HTML pages to **Next.js (App Router) + TypeScript**, deployed on Vercel.
- Effort: **~27.5 build days** for one developer (~25 if duplicate pages are dropped), in **6 phases** plus a Step 0.
- **Built and tested locally only.** Nothing is pushed to GitHub or deployed until the whole site is done (Phase 6). Every phase is checked on `localhost`.
- Each page keeps its current look: its inline CSS becomes a CSS Module, its inline JS becomes small client components.
- Work happens on a local branch (`nextjs-migration`) in a new `web/` folder. Commits stay local; the current static site on `main` keeps running untouched.
- Work is split by difficulty across models (section 11): Opus for design, hard pages, payments and reviews; Sonnet for standard page conversions; Haiku for mechanical jobs.

## 2. Current state (as of 2026-11-20)

| Area | What is there |
| --- | --- |
| Root pages | 39 HTML pages + `google9f84cde3f0341212.html` (Search Console verification) |
| Shared code | `styles.css` linked by 0 pages; `script.js` by 3; `assets/page-loader.js` (seal loader) by 34 |
| Inline styles | `careers` 39 `<style>` blocks, `origennt_partner_program` 37, `enquiry` 32, `contact_us` 30, `index` 28 |
| Embedded images | ~4.4 MB base64 in `founders_circle`, `gci`, `enquiry`, `contact_us`, `careers`, `origennt_partner_program`, `index`, `studio`, `brand-book` |
| Navigation | Hand-copied into 16+ pages in several versions |
| Fonts | Libre Baskerville (24 pages), Inter (4), Cormorant Garamond (3), Playfair Display (1) |
| Third-party | Razorpay checkout (14 pages), Web3Forms (3+), Chart.js 4.4.0/4.4.1 (4), Leaflet 1.9.4 (2), Three.js r128 (1) |
| Media | `hero-background-video.mp4`, PDFs (brand book, brochures, company profile), `assets/origennt_seal.png` |
| Sub-apps | `launchpad/` (page + 8 API files, Razorpay, webhook, reminders, SQL), `offers/` (page + 3 API files, Razorpay), `ORIGENNT-HR/` (login + dashboard + 5 API files, sessions), root `api/hr.js` (Apps Script proxy) |
| Hosting | Vercel, domain `origennt.com` (`CNAME`); no `cleanUrls`, so live URLs end in `.html` |

**Existing problems (fix during migration):**
- 12 nav/footer links point to `management-consulting.html`, which does not exist.
- `sitemap.xml` lists ~130 URLs; only ~15 exist.
- Nav links use absolute `https://origennt.com/...` URLs, so local testing jumps to the live site. Use relative links in Next.js (`<Link href="/careers">`).
- Pre-existing JS errors: `careers.html` (`selectService` sets `textContent` on null) and `origennt_partner_program.html` (menu `addEventListener` on null).

## 3. Step 0 — decisions needed before Phase 2

Phase 1 can start without these. Phase 2 cannot.

- [ ] **Duplicates — keep which?** `growth` vs `growth_v2` · `web_digital` vs `web_digital_v2` · `contact` vs `contact_us` vs `enquiry` · `insight` vs `insights` · `management-c` (article) vs `management-consulting_` (service page)
- [ ] **Unlinked pages:** `studio`, `brand-book`, `founders_circle` — migrate (campaign pages) or drop?
- [ ] **Management Consulting URL:** make `/management-consulting` the `management-consulting_` page?
- [x] **Sub-apps:** merge launchpad/offers/HR into the same Next.js app (recommended) or keep separate Vercel projects? → first **Merge** (2026-12-01), revised 2026-12-05: **LAUNCHPAD and HR separate** Next.js apps/projects, offers in the main app (D13)
- [ ] **URL style:** clean URLs (`/about`) + 301 from `/about.html` (recommended) or keep `.html`?
- [x] **Sitemap:** generate from real routes (recommended) or build the ~115 missing pages? → **generated from real routes** (2026-12-05, D20)

Record answers here:

```
Duplicates:
Unlinked pages:
Management Consulting URL:
Sub-apps: LAUNCHPAD + HR = separate apps (web-launchpad/, web-hr/); offers in web/ (2026-12-05) — MIGRATION_LOG D13
URL style:
Sitemap: generated from the real routes (2026-12-05) — MIGRATION_LOG D20
```

## 4. Target architecture

```
web/
├─ app/
│  ├─ layout.tsx              # <html>, fonts, SiteHeader, SiteFooter, PageLoader
│  ├─ page.tsx                # homepage (was index.html)
│  ├─ (site)/<route>/        # pages with the homepage header + footer (homepage, careers, contact-us, …)
│  ├─ (sidebar)/<route>/     # pages with the dark left sidebar (29 pages) — page.tsx + page.module.css
│  ├─ (standalone)/<route>/  # pages with their own one-off navigation
│  ├─ launchpad/, offers/, hr/  # sub-apps (Phase 5)
│  ├─ api/                    # route handlers (TypeScript)
│  ├─ sitemap.ts, robots.ts
│  └─ not-found.tsx
├─ components/
│  ├─ layout/                 # SiteHeader, MobileNav, SiteFooter, PageLoader
│  ├─ ui/                     # Button, SectionKicker, Card, Reveal
│  ├─ forms/                  # EnquiryForm (Web3Forms)
│  └─ integrations/           # RazorpayButton, ChartBlock, LeafletMap, ThreeScene
├─ lib/                       # razorpay.ts, session.ts, seo.ts, types.ts
├─ styles/                    # tokens.css, globals.css
├─ public/                    # images, video, PDFs, favicon, seal, google verification file
├─ next.config.ts             # redirects from *.html, security headers
└─ tsconfig.json              # strict: true
```

| Choice | Decision |
| --- | --- |
| Framework | Next.js App Router, current stable |
| Language | TypeScript, `strict: true` |
| Styling | CSS Modules per page + shared `tokens.css`. **No Tailwind** for migrated pages (would double the effort). |
| Rendering | Static (SSG) for all marketing pages; server code only in API routes |
| Images | Files in `/public`, served with `next/image` |
| Interactivity | Small `"use client"` components; everything else server-rendered |
| URLs | Clean routes + 301 redirects from every old `.html` URL |

**Conventions every session must follow**
- One page = one folder: `app/(site|sidebar|standalone)/<route>/page.tsx` + `page.module.css` (group = the old page's navigation style, decision D2 in `docs/MIGRATION_LOG.md`).
- Every migrated page, asset and deviation is recorded in `docs/MIGRATION_LOG.md`.
- Keep each page's CSS rules **in their original order** when moving to the CSS Module (pages rely on later blocks overriding earlier ones).
- Copy `<title>`, meta description, Open Graph and JSON-LD **word for word** into the page's `metadata` export.
- Never hard-code `https://origennt.com` in internal links; use `<Link href="/...">`.
- Secrets only in env vars (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `HR_API_SECRET`, `WEB3FORMS_KEY`, DB URL). Never commit them.
- Payments are tested only with Razorpay **test keys**.

## 5. Shared foundations (Phase 1)

| # | Component | Built from |
| --- | --- | --- |
| 1 | `styles/tokens.css` | Colours/spacing repeated across pages (red `#d7192f`, maroon `#681326`, cream `#f7f6f2`) |
| 2 | Fonts | `next/font/google` for Libre Baskerville, Inter, Cormorant Garamond, Playfair Display |
| 3 | `SiteHeader` + `MobileNav` | Nav from `index.html`; fixes the broken Management Consulting link |
| 4 | `SiteFooter` | Footer from `index.html` (CIN, Udyam emblem) |
| 5 | `PageLoader` | `assets/page-loader.js` + `#orx-page-loader` CSS from `index.html`, using `/origennt_seal.png` |
| 6 | `Reveal` | Scroll-reveal `IntersectionObserver` code repeated in 37 pages |
| 7 | `EnquiryForm` | Web3Forms forms (index, contact, careers, enquiry, contact_us, partner program, web_digital, growth-leak-audit) |
| 8 | `RazorpayButton` | Checkout code on 14 pages; loads `checkout.js` on click; order created server-side |
| 9 | `ChartBlock`, `LeafletMap`, `ThreeScene` | Chart.js (4 pages, one version), Leaflet (2), Three.js (1), client-only |
| 10 | SEO helpers | `metadata` per page; JSON-LD on the 11 pages that have it |

## 6. Page-by-page plan

Days = convert + extract images + side-by-side check, for one developer.

| Page (today) | New route | Phase | Complexity | Special handling | Days |
| --- | --- | --- | --- | --- | --- |
| `index.html` | `/` | 1 | High | Loader + seal, 28 style blocks, 4 base64 images, Web3Forms, JSON-LD | 1.5 |
| `about.html` | `/about` | 2 | Low | Content only | 0.25 |
| `services.html` | `/services` | 2 | Low | Service grid | 0.25 |
| `strategy.html` | `/strategy` | 2 | Low | Content only | 0.25 |
| `our-approach.html` | `/our-approach` | 2 | Low | Content only | 0.25 |
| `organizational-design.html` | `/organizational-design` | 2 | Low | Content only | 0.25 |
| `privacy-policy.html` | `/privacy-policy` | 2 | Low | Legal text | 0.25 |
| `terms-of-use.html` | `/terms-of-use` | 2 | Low | Legal text, 3 scripts | 0.25 |
| `insights.html` | `/insights` | 2 | Low | Article listing | 0.25 |
| `insight.html` | → `/insights` | 2 | Low | Likely duplicate | 0.25 |
| `management-c.html` | `/what-is-management-consulting` | 2 | Low | Article, JSON-LD | 0.25 |
| `talent-acquisition.html` | `/talent-acquisition` | 3 | Medium | Razorpay, video | 0.5 |
| `executive-search.html` | `/executive-search` | 3 | Medium | Razorpay | 0.4 |
| `payroll-compliance.html` | `/payroll-compliance` | 3 | Medium | Razorpay | 0.4 |
| `hr-analytics.html` | `/hr-analytics` | 3 | Medium | Razorpay | 0.4 |
| `learning-development.html` | `/learning-development` | 3 | Medium | Razorpay | 0.4 |
| `change-management.html` | `/change-management` | 3 | Medium | Razorpay | 0.4 |
| `audit-solutions.html` | `/audit-solutions` | 3 | Medium | Razorpay, case studies | 0.4 |
| `services-for-business.html` | `/services-for-business` | 3 | Medium | Razorpay | 0.4 |
| `internship.html` | `/internship` | 3 | Medium | Razorpay, JSON-LD | 0.4 |
| `campus.html` | `/campus` | 3 | Medium | Case studies | 0.4 |
| `campus-ambassador.html` | `/campus-ambassador` | 3 | Medium | Application form | 0.4 |
| `growth.html` | `/growth` | 3 | Medium | Razorpay | 0.4 |
| `growth_v2.html` | → `/growth` | 3 | Medium | Duplicate draft; pick one | 0.4 |
| `business-registration.html` | `/business-registration` | 3 | Medium | Razorpay, 4 scripts | 0.5 |
| `growth-leak-audit.html` | `/growth-leak-audit` | 3 | Medium | Razorpay + Web3Forms | 0.5 |
| `management-consulting_.html` | `/management-consulting` | 3 | Medium | Razorpay, Chart.js | 0.5 |
| `affiliate.html` | `/affiliate` | 3 | Medium | Chart.js | 0.5 |
| `contact.html` | `/contact` | 3 | High | Three.js, Web3Forms | 0.75 |
| `web_digital_v2.html` | `/web-digital` | 3 | High | Razorpay, Web3Forms, Chart.js, Leaflet | 0.75 |
| `web_digital.html` | → `/web-digital` | 3 | High | Older version; drop if v2 is live | 1.0 |
| `careers.html` | `/careers` | 4 | Very high | 997 KB, 39 style blocks, 13 scripts, base64, Web3Forms | 1.25 |
| `origennt_partner_program.html` | `/partner-program` | 4 | Very high | 855 KB, 37 style blocks, Web3Forms, localStorage | 1.25 |
| `gci.html` | `/global-consulting-index` | 4 | Very high | 931 KB, index data, form, JSON-LD | 1.0 |
| `founders_circle.html` | `/founders-circle` | 4 | High | 8 base64 images, Razorpay, form | 1.0 |
| `enquiry.html` | `/enquiry` | 4 | High | 905 KB, Web3Forms, localStorage | 0.75 |
| `contact_us.html` | `/contact-us` or → `/contact` | 4 | High | Near-twin of `enquiry` | 0.75 |
| `studio.html` | `/studio` | 4 | Medium | 2 base64 images, unlinked | 0.5 |
| `brand-book.html` | `/brand-book` | 4 | Medium | Mostly base64 images, unlinked | 0.5 |

## 7. Sub-apps and API (Phase 5)

| Sub-app | Moves to | Days | Care points |
| --- | --- | --- | --- |
| `launchpad/` | `app/launchpad` + `app/api/launchpad/*/route.ts` | 1.5 | Webhook signature on raw body; reminders may need Vercel Cron; same DB |
| `offers/` | `app/offers` + `app/api/offers/*/route.ts` | 0.75 | Server-side signature check; prices from server catalog only |
| `ORIGENNT-HR/` | `app/hr/login`, `app/hr/(protected)` + `app/api/hr/*` + middleware | 1.0 | Cookie flags unchanged; `no-store` on login |
| `api/hr.js` | merged into HR API | incl. | Differs from `ORIGENNT-HR/api/hr.js` — confirm which is live |

Razorpay's webhook URL is changed in the Razorpay dashboard **only at cutover**.

**As built (Phase 5, revised 2026-12-05):** LAUNCHPAD and HR are **separate Next.js + TypeScript apps** in
`web-launchpad/` and `web-hr/` (their own Vercel projects on launchpad.origennt.com and hr.origennt.com), with every
old URL and API path kept, so the Razorpay webhook URL and reminder-email links stay the same. Offers is in the main
app (`web/app/offers` + `web/app/api/offers/*`). HR's dashboard is guarded by `web-hr/proxy.ts`. Root `api/hr.js` was
not ported (unauthenticated, unused). Details: MIGRATION_LOG D13–D18 and §5 "Phase 5". Go-live: switch each existing
sub-app project's root directory to `web-launchpad` / `web-hr`, keep the same env vars (same `CRON_SECRET`,
`HR_SESSION_SECRET`), set `RAZORPAY_ALLOW_LIVE=true` with the live keys.

## 8. SEO, URLs, redirects, and going live (Phase 6)

This is the only phase that leaves the local machine:
1. Final full QA on `localhost` (section 9) and production build (`npm run build`) with no errors.
2. Push the `nextjs-migration` branch to GitHub; check the Vercel preview build once.
3. Switch the Vercel project to build from `web/`, attach `origennt.com`, update the Razorpay webhook URL.
4. Merge to `main`. Keep the old static deployment available for rollback.

- 301 for every old URL in `next.config.ts` (e.g. `/about.html` → `/about`, `/origennt_partner_program.html` → `/partner-program`).
- `app/sitemap.ts` from real routes; resubmit in Search Console.
- `app/robots.ts`: allow all + sitemap.
- `public/google9f84cde3f0341212.html` kept at the same path.
- `alternates.canonical` per page.
- Security headers from `launchpad/vercel.json` applied site-wide.

## 9. Testing and QA

| Check | How | When |
| --- | --- | --- |
| Visual match | Old vs new screenshots at 375 / 768 / 1440 px (Playwright) | Every page |
| Links | Crawl `localhost` for broken links/images | End of each phase |
| Forms | Submit each Web3Forms form on `localhost` | Pages with forms |
| Payments | Razorpay test mode: order → pay → verify → webhook | Razorpay pages, Phase 5 |
| HR login | Login, load, logout; `/hr` blocked when logged out | Phase 5 |
| Redirects | Every old `.html` URL returns 301 to the right route | Before cutover |
| SEO tags | Script diff of title/description/OG/JSON-LD | Before cutover |
| Performance | Lighthouse on home, careers, one service page; ≥ today | End of Phase 4 |

## 10. Risks

| Risk | Mitigation |
| --- | --- |
| Visual drift on pages with 24–39 stacked style blocks | Keep CSS order; visual diffs at 3 widths |
| Payment flow breaks | Test mode end to end; webhook switched only at cutover; old deploy kept |
| Ranking drop | 301s, identical metadata, sitemap resubmitted |
| Inline scripts depend on globals / DOM timing | Move into client components with `useEffect`; test interactions |
| Edits to old HTML during migration | Log every change and re-apply, or freeze old HTML from Phase 2 |
| Sub-app settings outside repo (DB, cron, Apps Script) | List all env vars/services before Phase 5 |

**Rollback:** the static deployment stays on Vercel; point the domain back within minutes.

## 11. How to run this with Claude

### One lead session per phase, subagents for the pieces

Each phase gets **one new lead session running Opus**. The lead plans the phase, owns the shared code
(`components/`, `styles/`, `lib/`, `next.config.ts`), and reviews every page. It hands individual pages and
mechanical jobs to **subagents on cheaper models**, which work in parallel because each page lives in its own folder.

```
Lead session (Opus) ── plans phase, owns shared components, reviews and fixes
 ├─ Subagent (Sonnet) ── converts page A  → app/(marketing)/a/
 ├─ Subagent (Sonnet) ── converts page B  → app/(marketing)/b/
 ├─ Subagent (Haiku)  ── extracts base64 images → public/, builds redirect list
 └─ Lead (Opus)       ── compares every page vs the old one at 3 widths, fixes, commits
```

Rules for subagents:
- A subagent touches **only its own page folder** (and new files in `public/`). If it needs a change to a shared component, it reports it; the lead makes the change.
- No subagent commits or pushes. The lead commits locally once the phase passes review.
- The lead re-checks every subagent page side by side before marking it done. A cheaper model's output is not trusted unreviewed.

### Which model does what

| Work | Model | Why |
| --- | --- | --- |
| Phase planning, shared components, architecture, `next.config.ts` | **Opus** | Decisions here affect every later page |
| Homepage pilot (Phase 1) | **Opus** | Sets the pattern all other pages copy |
| Simple content pages (Phase 2) | **Sonnet** | Straightforward HTML → TSX with existing components |
| Service pages (Phase 3) | **Sonnet**; `contact` (Three.js) and `web-digital` (Leaflet, charts, 2 forms) on **Opus** | Most are the same pattern; those two are complex |
| Heavy pages (Phase 4: careers, partner-program, gci, founders-circle, enquiry, contact_us) | **Opus** | 24–39 stacked style blocks; easy to break visually |
| `studio`, `brand-book` (Phase 4) | **Sonnet** | Mostly images |
| Sub-apps, payments, webhooks, HR login (Phase 5) | **Opus** | Money and authentication; must be exact |
| Extract base64 images, copy PDFs/video to `public/`, list metadata, build redirect map, generate sitemap, crawl for broken links | **Haiku** | Mechanical, easy to check |
| Visual comparison and final review of every page | **Opus** (lead) | Catches what cheaper models miss |

Rough split: about 50% of page work runs on Sonnet, 15% on Haiku, 35% on Opus (shared code, hard pages, payments and all reviews).

### Sessions in order (all local, nothing pushed until Phase 6)

Start each lead session with:

> Read `docs/MIGRATION_PLAN.md`. You are the **Opus lead for Phase N**, on the local `nextjs-migration` branch, inside `web/`.
> Follow section 4 conventions and section 11 rules: delegate pages to Sonnet subagents and mechanical jobs to Haiku subagents per the model table, review every page yourself on `localhost` at 375/768/1440 px.
> Do not push or deploy. When done, update section 12, commit locally, and tell me what to check on `localhost`.

| Session | Phase | Lead | Subagents | Needs before starting |
| --- | --- | --- | --- | --- |
| 1 | Phase 1 — scaffold, foundations, homepage pilot | Opus | Haiku (image extraction) | Nothing |
| 2 | Phase 2 — 10 simple pages | Opus | Sonnet ×3–4, Haiku | Pilot approved; Step 0 answered |
| 3 | Phase 3 — 20 service pages | Opus | Sonnet ×4–5, Haiku | Phase 2 approved |
| 4 | Phase 4 — 8 heavy pages | Opus | Sonnet (studio, brand-book), Haiku | Phase 3 approved |
| 5 | Phase 5 — sub-apps and APIs | Opus | Haiku (env var inventory) | Phase 1 approved; env var list |
| 6 | Phase 6 — final QA, push to GitHub, go live | Opus | Haiku (link crawl, redirect check) | Everything approved by you |

## 12. Status

| Phase | Status | Branch / PR | Notes |
| --- | --- | --- | --- |
| Step 0 — decisions | **All answered** | — | 2026-11-20/21: keep sidebar nav, keep all pages (duplicates too), clean URLs, Razorpay as deployed, insights form blank (MIGRATION_LOG §2). 2026-12-05: LAUNCHPAD + HR separate apps, offers in main app (D13). Sitemap generated from real routes (D20). **All answered.** |
| 1 — Foundations + homepage | **Done** (approved 2026-11-20) | local branch `claude/zen-pare-8b164c` (not pushed) | `web/` scaffolded (Next.js 16.4 App Router, TS strict). Shared foundations built. Homepage matches old `index.html` at 375/768/1440 px (same page heights, 0.005–0.017% pixel diff = image anti-aliasing). See Phase 1 notes below. |
| 2 — Simple pages | **Done** (approved 2026-11-21) | local branch `claude/zen-pare-8b164c` (not pushed) | 10 pages migrated (about, services, strategy, our-approach, organizational-design, privacy-policy, terms-of-use, insights, insight, what-is-management-consulting). All match the old pages at 375/768/1440 px (identical heights; ≤0.09% pixels, explained in MIGRATION_LOG §5). Decisions D2–D6 in MIGRATION_LOG §2. |
| 3 — Service pages | **Done** (approved 2026-12-05) | local branch `claude/zen-pare-8b164c` (not pushed) | All 20 pages migrated (incl. duplicates kept per D7). See MIGRATION_LOG §5 "Phases 3 + 4". |
| 4 — Heavy pages | **Done** (approved 2026-12-05) | local branch `claude/zen-pare-8b164c` (not pushed) | All 8 pages migrated. Every old page now has a route (39 + Search Console file). See MIGRATION_LOG §5. |
| 5 — Sub-apps | **Done** (approved 2026-12-05) | local branch `claude/phase5-subapps-69003c` (not pushed; cut from `claude/zen-pare-8b164c`) | LAUNCHPAD → `web-launchpad/`, HR → `web-hr/` (separate apps, D13 revised 2026-12-05), offers → `web/app/offers`; pages as legacy islands (D14), 13 API routes in TypeScript at their old paths. Pages match the old ones at 375/768/1440 px (0 % except font smoothing on the HR login); 61/61 API tests. Two live bugs fixed: launchpad APIs crash, offers APIs missing. See MIGRATION_LOG §5 "Phase 5". |
| 6 — Cutover | **Local part done** (2026-12-05) — push + deploy waiting for your local check | local branches `nextjs-migration` = `claude/phase5-subapps-69003c` (not pushed) | Redirects, canonicals, sitemap/robots, security headers, final QA (MIGRATION_LOG §5 "Phase 6"). Remaining steps: `docs/GO_LIVE.md` §2–7. |

### Phase 1 notes (for review and for later phases)

- **CSS approach (all phases):** page CSS is generated, not hand-converted. `web/scripts/port-legacy-css.mjs` copies every
  `<style>` block in its original order into the page's CSS Module and scopes it with a zero-specificity
  `:where(html:has(.marker))` prefix, so the cascade is identical to the old page. The same tool generates the
  SiteHeader / SiteFooter / PageLoader modules. Workflow: `web/README.md`.
- **Tailwind CDN:** 9 old pages load `cdn.tailwindcss.com` without using utilities, but its preflight and its
  `.container` rule change the layout, so the captured stylesheet is inserted at the same cascade position.
  Pages with the CDN need the same capture (`web/scripts/legacy/tailwind-cdn-index.css` shows how).
- **Fonts:** `web/lib/fonts.ts` must be opted into per page. Loading Inter site-wide changed the homepage, which
  never loaded Inter (its "Inter" falls back to the system font).
- **Links:** header/footer section links point at the homepage (`/#services`); page links go through
  `web/lib/routes.ts` (planned routes from section 6; update after Step 0). Pages not migrated yet show the 404 page.
- **Forms:** `EnquiryForm` defaults to the old native POST to Web3Forms (key from `WEB3FORMS_KEY`);
  `mode="ajax"` is available for pages that showed an inline status.
- **Razorpay:** `/api/razorpay/order` prices from `web/lib/razorpay/catalog.ts` only (the browser never sends an amount),
  `/api/razorpay/verify` checks the signature, live keys are refused unless `RAZORPAY_ALLOW_LIVE=true`.
  Not exercised end to end yet (no test keys configured); the homepage has no payment button.
- **Kept as-is from the old page:** at 1440 px the old homepage is ~68 px wider than the viewport (horizontal
  scroll); the port reproduces it. Zoho SalesIQ chat loads the same way. Photos are still hot-linked from Unsplash.
- **Not done in Phase 1:** `ChartBlock` / `LeafletMap` / `ThreeScene` (section 5 row 9; build with the first page
  that needs them in Phase 3), redirects and sitemap/robots (Phase 6).

