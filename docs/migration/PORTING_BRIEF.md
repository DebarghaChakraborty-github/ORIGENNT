# Porting brief for page agents (Phases 2–4)

Read this whole file before touching anything. Repo (git worktree):
`C:\Users\KIIT\Desktop\New folder (4)\ORIGENNT\.claude\worktrees\zen-pare-8b164c` — the Next.js app is in `web/`.
Old pages are the `*.html` files in the repo root. **Never edit, move or delete them.**

## Goal
Each old page becomes a Next.js route that looks and behaves **exactly** like the deployed old page — same text,
same CSS (same rule order), same interactions, same quirks. The only intended differences are listed under
"Shared chrome" below. When in doubt, match the old page and report the question.

## Hard rules
- Touch only your own page folder(s) under `web/app/(sidebar|site|standalone)/<route>/`, your
  `web/scripts/legacy/<route>.port.json`, and **new** files in `web/public/`. Nothing else.
- If you think a shared file needs a change (`components/`, `lib/`, `styles/`, `scripts/*.mjs`, layouts,
  `next.config.ts`, `package.json`), **don't change it** — describe it in your report.
- Do not run `next build`, `next dev`, `next start`, `npm install`, or any git command that changes state.
  Check your work from `web/` with `npx tsc --noEmit` and `npx eslint "app/(<family>)/<route>"`.
  (Ignore errors in files that aren't yours; mention them.) Other agents work in parallel in other folders.
- Never edit generated CSS (`page.module.css`) by hand. If the CSS is wrong, fix the port config and re-run.
- Set `NODE_NO_WARNINGS=1` before running the scripts (silences a harmless Node warning).

## Workflow (from `web/`)
1. `node scripts/scaffold-page.mjs <old-file>.html --force` — detects the page family, writes the port config,
   generates the CSS Module (incl. the Tailwind CDN capture if the old page loaded it), writes a first
   `page.tsx`, and prints what still needs you (`!` lines). Re-run it whenever you want a fresh start.
2. Head: `node scripts/port-legacy-html.mjs ../<old-file>.html --head` prints every head tag. Copy title,
   description, robots, canonical, keywords, author, Open Graph, Twitter, icons and any other meta **word for
   word** into `metadata` (pattern: `app/(site)/page.tsx`, incl. `other: {...}` for non-standard names).
   Base64 icons → extract to `web/public/images/<route>/`. JSON-LD: copy the raw text (every block) into
   `jsonLd.ts` (`export const jsonLd = String.raw\`...\``) and render
   `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />` first in the page.
   Don't add tags the old page didn't have. Canonical/og:url values are copied as-is even if wrong (logged for go-live).
3. Inline scripts — read every one of them. The scaffold covers: the sidebar trio (cursor, hamburger, overlay
   → `SidebarShell`), `.reveal` (→ `RevealObserver`, **verify the detected class + threshold against the old
   script**), Google Analytics (→ `GoogleAnalytics`), Zoho chat (→ `ZohoSalesIQ`), Razorpay script tag
   (→ `LegacyRazorpayScript`). Port everything else:
   - content/state changes (tabs, accordions, filters, counters, modals, forms, pricing toggles, quizzes,
     calculators) → `"use client"` components in `<route>/_components/`, with React state. Keep the same class
     names / ids / data attributes / DOM structure so the CSS still matches. Never `innerHTML` React-rendered nodes.
     For very large static markup trees whose old script only toggles classes, a delegated class-toggle
     effect component is acceptable — say so in the report.
   - class/style-only effects (scroll progress, parallax, sticky headers, scroll-spy) → a small `"use client"`
     effects component with `useEffect` + cleanup (see `app/(site)/_home/HomeEffects.tsx`).
   - inline `onclick=`/`oninput=`… attributes are dropped by the converter and listed — re-implement each one.
   - Keep `page.tsx` a server component; import the client pieces into it.
   - Don't fix old behaviour silently. If the old script was broken (throws on a missing element etc.),
     make the new one not crash and **report** it.
4. Assets: copy every file the converter lists to `web/public/<same path>` (byte-for-byte `cp`). Base64 images
   in the body → extract to `web/public/images/<route>/<name>.<ext>` and use that path. External URLs stay.
5. Links: the converter maps old `.html` links to new routes (`lib/routes.ts`) and uses `<Link>`; links to the
   homepage stay `<a href="/">` on purpose. `mailto:`, `tel:`, `wa.me`, external URLs stay `<a>`.
6. Prettier, from inside your page folder: `npx --yes prettier@3.3.3 --print-width 120 --write "**/*.tsx"`.

## Shared chrome (the only intended differences)
- **Sidebar pages** (`app/(sidebar)`): render `<SidebarShell classes=… overlay=… active=… />` (the scaffold fills
  it in). The canonical sidebar menu replaces the page's own copy. Elements that sat outside `.main` / sidebar in
  the old body (modals, progress bars, floating buttons): render them in `page.tsx` in the same order.
- **Site pages** (`app/(site)`, old pages with the homepage `main-nav` header): the group layout renders the shared
  `SiteHeader` (utility bar, header, mobile menu) and `SiteFooter`. **Do not** render the page's own
  `.utility`, `header.main-nav`, `#mobileMenu`, `footer.footer`, skip link or `#orx-page-loader`, and **do not**
  port the page's copies of the header scripts (scroll state, mobile menu, search) or the loader script — they're
  shared. The page's CSS Module still contains its own header/footer rules, so the shared header is styled the
  way that page styled it. Report any visible header/footer difference you notice.
- **Standalone pages** (`app/(standalone)`): everything in the old `<body>` except the loader and scripts.
- The seal loader is rendered by the root layout on every page — drop `page-loader.js` and inline loader markup.

## Payments, forms, third-party libraries
- **Razorpay (decision D8 — keep as deployed):** port the old checkout flow exactly (same modal/form UI, same
  amounts, same options, same success/failure messages, same WhatsApp fallback), but call
  `openLegacyRazorpay(options)` from `@/lib/legacy-razorpay` instead of `new Razorpay(options).open()`, and **omit
  the hard-coded `key`** (it comes from env). Exception: if the old page used a placeholder key
  (`'YOUR_RAZORPAY_KEY_ID'`), pass that same placeholder as `key`. Render `<LegacyRazorpayScript />`.
- **Web3Forms:** a plain POST form → `components/forms/EnquiryForm.tsx` (`mode="native"`), key from
  `web3formsKey()` (`lib/web3forms.ts`), never hard-coded. If the old page submitted with `fetch` (JSON/AJAX) and
  showed an inline message, port that exact behaviour in a client component and get the key from a server prop
  (`web3formsKey()` in `page.tsx` → prop). If it loaded `https://web3forms.com/client/script.js`, load it with
  `next/script` (`afterInteractive`) and keep its expected markup.
- **Chart.js / Leaflet / Three.js:** load them with `useExternalScript(<exact old URL>)` from
  `@/lib/use-external-script` (URLs listed in that file) and run the old init code in a `useEffect` once ready;
  destroy charts / remove maps / dispose renderers on unmount. Leaflet's CSS: render
  `<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" precedence="default" />` in the page.
- **Google Maps iframes, simpleicons, Unsplash:** keep the same URLs.

## Fonts
`web/lib/fonts/README.md`. The scaffold maps the old Google Fonts URL to the right `lib/fonts/*` files and puts
the `.variable` classes on the first element. If it reports an UNMAPPED font, report it (don't add font files).

## Shared pieces you can use (read their source)
- `components/layout/SidebarShell.tsx`, `components/ui/Reveal.tsx` (`RevealObserver`, `Reveal`)
- `components/forms/EnquiryForm.tsx`, `lib/web3forms.ts`
- `components/integrations/{GoogleAnalytics,ZohoSalesIQ,LegacyRazorpayScript}.tsx`, `lib/legacy-razorpay.ts`
- `lib/use-external-script.ts`, `lib/routes.ts`, `lib/site.ts` (WhatsApp number/message, socials)
- `types/css.d.ts` — CSS custom properties are allowed in `style={{ "--x": … }}`
- Reference results: `app/(sidebar)/about/` (simple), `app/(sidebar)/our-approach/` (interactive),
  `app/(site)/page.tsx` + `_home/` (homepage: big interactive page), `app/(standalone)/insights/`.

## Report back (short)
For each page: route; files created; head tags copied (list); scripts ported (old behaviour → new component);
payments/forms/libraries handled how; assets copied; anything you could NOT match or chose differently and why;
old bugs found; shared changes you need.
