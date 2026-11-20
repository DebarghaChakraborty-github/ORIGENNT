# Porting brief for page agents (Phase 2+)

Read this whole file before touching anything. Repo (git worktree):
`C:\Users\KIIT\Desktop\New folder (4)\ORIGENNT\.claude\worktrees\zen-pare-8b164c` — the Next.js app is in `web/`.
Old pages are the `*.html` files in the repo root. **Never edit, move or delete them.**

## Goal
Each old page becomes a Next.js route that looks and behaves **exactly** like the old page (except the shared
sidebar menu, see below). Same text, same CSS, same order of rules, same interactions.

## Hard rules
- Touch only your own page folder(s) `web/app/(sidebar)/<route>/` (or `web/app/(standalone)/<route>/`), your
  `web/scripts/legacy/<route>.port.json`, and **new** files in `web/public/`. Nothing else.
- If you think a shared file needs a change (`components/`, `lib/`, `styles/`, `scripts/*.mjs`, layouts,
  `next.config.ts`, `package.json`), **don't change it** — describe it in your report.
- Do not run `next build`, `next dev`, `next start`, `npm install`, or any git command that changes state.
  Check your work with `npx tsc --noEmit -p web` and `npx eslint "web/app/(sidebar)/<route>"` (from the repo root),
  or `npx tsc --noEmit` / `npx eslint "app/(sidebar)/<route>"` from `web/`. (Ignore tsc errors in files that
  aren't yours; mention them.)
- Never edit generated CSS (`page.module.css`) by hand. If the CSS is wrong, fix the port config and re-run.
- Set `NODE_NO_WARNINGS=1` before running the scripts (silences a harmless Node warning).

## Sidebar pages — workflow (from `web/`)
1. `node scripts/scaffold-sidebar-page.mjs <old-file>.html` — creates the port config, the CSS Module, and a
   first `page.tsx`, and prints what still needs you (`!` lines). Use `--force` to regenerate.
2. Head: `node scripts/port-legacy-html.mjs ../<old-file>.html --head` prints every head tag. Copy title,
   description, robots, canonical, Open Graph, Twitter and any other meta **word for word** into `metadata`
   (see `app/(site)/page.tsx` for the full pattern incl. `other: {...}`). JSON-LD: copy the raw text into
   `app/(sidebar)/<route>/jsonLd.ts` as `export const jsonLd = String.raw\`...\`` and render
   `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />` first in the page.
   Do not add tags the old page didn't have.
3. Inline scripts: the scaffold already covers the standard trio (custom cursor, hamburger/overlay → `SidebarShell`;
   `.reveal` → `vis` → `<RevealObserver visibleClass="vis" threshold={…} />`). Port anything else:
   - content/state changes (tabs, accordions, filters, counters, modals, forms) → a `"use client"` component in
     `app/(sidebar)/<route>/_components/`, using React state. Keep the same class names / ids / DOM structure
     so the CSS still matches. Never `innerHTML` React-rendered nodes.
   - class/style-only effects (scroll progress, parallax) → a small `"use client"` effects component with
     `useEffect` + cleanup (see `app/(site)/_home/HomeEffects.tsx`).
   - Keep the page itself a server component; import the client pieces into it.
   - Look at the old script carefully — fix nothing silently. If the old script was broken (e.g. throws on a
     missing element), make the new one not crash and **report** it.
4. Elements outside `.main` (modals, progress bars…) that the scaffold lists: render them in `page.tsx` in the
   same DOM position as the old page (SidebarShell renders cursor, ring, hamburger, overlay, sidebar — in that order).
5. Assets: copy every file the converter lists to `web/public/<same path>` (byte-for-byte `cp`). Base64 images:
   extract to `web/public/images/<route>/<name>.<ext>` and use that path. External image URLs stay as they are.
6. Links: the converter already maps old `.html` links to new routes (`lib/routes.ts`) and uses `<Link>`;
   links to the homepage stay `<a href="/">` on purpose. `mailto:`, `tel:`, `https://wa.me/...` stay `<a>`.
7. Forms: if the old page posts to Web3Forms, use `components/forms/EnquiryForm.tsx` (key from env via
   `lib/web3forms.ts`, never hard-code it). Razorpay: report it, don't wire it (Phase 3).
8. Prettier: `npx --yes prettier@3.3.3 --print-width 120 --write "app/(sidebar)/<route>/**/*.tsx"`.

## Standalone pages (no sidebar, no homepage header)
Same steps, done by hand: create `web/scripts/legacy/<route>.port.json` like
`web/scripts/legacy/about.port.json` but with output `../../app/(standalone)/<route>/page.module.css` and your own
marker; run `node scripts/port-legacy-css.mjs scripts/legacy/<route>.port.json`; convert the body with
`node scripts/port-legacy-html.mjs ../<old>.html "body"` and render its children in `page.tsx` (drop the
`page-loader.js` script — the root layout renders the loader); put `className={s.<marker>}` on the outermost
element you render (and the font `.variable` classes).

## Fonts
`web/lib/fonts/README.md`. Import only what the old page's Google Fonts URL loads, with the same weights, from
its own file, and put `<font>.variable` on the page root. If no file matches the exact weights, report it.

## Shared pieces you can use (read their source)
- `components/layout/SidebarShell.tsx` — `classes`, `overlay`, `active`, `extraSections`
- `components/ui/Reveal.tsx` — `RevealObserver`, `Reveal`
- `components/forms/EnquiryForm.tsx`, `lib/web3forms.ts`
- `lib/routes.ts` — `legacyRoutes`, `resolveLegacyHref`, `routes`
- `types/css.d.ts` — CSS custom properties are allowed in `style={{ "--x": … }}`
- Reference result: `web/app/(sidebar)/about/` (scaffolded, no extra scripts).

## Report back (short)
For each page: route; files created; head tags copied (list); scripts ported (old behaviour → new component);
assets copied; anything you could NOT match or chose differently and why; old bugs found; shared changes you need.
