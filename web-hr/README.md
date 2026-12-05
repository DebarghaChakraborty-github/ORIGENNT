# ORIGENNT HR — https://hr.origennt.com/

Next.js (App Router) + TypeScript port of `../ORIGENNT-HR/` (Phase 5 of the migration, `docs/MIGRATION_PLAN.md`).
Its own app and Vercel project (decision D13): same domain and URLs as before.

| URL | Route | Old file |
| --- | --- | --- |
| `/`, `/index.html` | `app/page.tsx` — dashboard, legacy island (D14); only with a valid session (`proxy.ts`, D16) | `index.html`, `index.js`, `index.css` |
| `/login.html` (also `/login`) | `app/login/page.tsx` — legacy island | `login.html`, `login.js`, `login.css` |
| `/api/auth/login`, `/logout`, `/session` | `app/api/auth/*/route.ts` | `api/auth/*.js` |
| `/api/hr` | `app/api/hr/route.ts` — session-checked proxy to the Apps Script backend | `api/hr.js` |
| — | `lib/session.ts` — same cookie (`origennt_hr_session`), token format and flags | `api/_lib/session.js` |

The old scripts run completely unchanged; `next.config.ts` maps `/index.html` and `/login.html` to the pages and
carries the old `vercel.json` headers (`no-store`, `Cross-Origin-Opener-Policy`).

```powershell
npm install
copy .env.example .env.local   # for local testing use the "Local testing" block
node scripts/mock-backends.mjs # second terminal: stand-in Apps Script on :5701
npm run build; npm run start   # http://localhost:3000/login.html → tester / correct-horse
```

On localhost the dashboard shows its built-in demo data (old behaviour: `index.js` uses demo mode on localhost).
Go-live: Vercel project with root directory `web-hr`, domain `hr.origennt.com`, env vars copied from the old
project (same `HR_SESSION_SECRET` keeps people logged in).
