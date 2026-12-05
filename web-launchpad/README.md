# LAUNCHPAD — https://launchpad.origennt.com/

Next.js (App Router) + TypeScript port of `../launchpad/` (Phase 5 of the migration, `docs/MIGRATION_PLAN.md`).
Its own app and Vercel project (decision D13): same domain, same URLs, same API paths as before.

| Path | What | Old file |
| --- | --- | --- |
| `app/page.tsx` | The page: legacy island (old markup + old script unchanged, D14) | `launchpad/index.html` |
| `app/api/create-order`, `verify-payment`, `razorpay-webhook`, `reminders`, `reminder-optout`, `resume`, `health` | Route handlers, same paths | `launchpad/api/*.js` |
| `lib/server.ts`, `lib/catalogue.json` | Supabase/Razorpay helpers, server price list | `api/_lib.js`, `api/catalogue` |
| `public/` | favicon, apple-touch-icon, og-image, robots.txt, sitemap.xml, llms.txt (same URLs), extracted images | |
| `next.config.ts` | headers of the old `vercel.json`; `/index.html` → `/` (old cleanUrls) | `launchpad/vercel.json` |

```powershell
npm install
copy .env.example .env.local   # fill in TEST values only (see the "Local testing" block)
npm run build; npm run start   # http://localhost:3000
```

Local API testing without real services: `node scripts/mock-backends.mjs` (stand-in Supabase on :5701).
Regenerate the page after a change to `../launchpad/index.html`:
`node ../web/scripts/port-legacy-island.mjs scripts/legacy/launchpad.island.json` and
`node ../web/scripts/port-legacy-css.mjs scripts/legacy/launchpad.port.json` (needs `npm install` in `../web`).

Go-live: Vercel project with root directory `web-launchpad`, domain `launchpad.origennt.com`, env vars copied from
the old project (same `CRON_SECRET`), `RAZORPAY_ALLOW_LIVE=true` with the live keys. The Razorpay webhook URL and the
Supabase pg_cron job stay as they are.
