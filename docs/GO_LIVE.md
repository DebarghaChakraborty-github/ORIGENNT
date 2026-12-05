# Go-live checklist (Phase 6)

Everything up to step 2 is done and committed **locally**. Nothing has been pushed or deployed. Steps 2–7 are
yours to do (or to ask Claude to do) once you have checked the site locally.

## 1. Check it locally (you)

Three apps, each on its own port. In each folder: `npm install` (first time only), then build and start.

| App | Folder | Start | Open |
| --- | --- | --- | --- |
| Main site (39 pages + offers) | `web/` | `npm run build; npm run start` | http://localhost:3000 |
| LAUNCHPAD | `web-launchpad/` | `npm run build; npx next start -p 3001` | http://localhost:3001 |
| HR | `web-hr/` | `npm run build; npx next start -p 3002` | http://localhost:3002/login.html |

- Old site side by side: `node web/scripts/serve-legacy.mjs` → http://localhost:5600/index.html
- HR login needs the local stand-in backend: `node web-hr/scripts/mock-backends.mjs` (second terminal), then
  `tester` / `correct-horse`, with the "Local testing" values of `web-hr/.env.example` in `web-hr/.env.local`.
- Try an old address: http://localhost:3000/about.html should land on `/about` (permanent 301).
- No payment can happen locally: no live Razorpay keys are configured.

## 2. Push (you, or ask Claude)

Push the local branch (`nextjs-migration`, same commit as `claude/phase5-subapps-69003c`) to GitHub and open a PR to
`main`. Don't merge yet: Vercel builds a **preview** for it first.

## 3. Main site — Vercel project serving origennt.com

1. Project Settings → General → **Root Directory: `web`**, Framework Preset: Next.js (build/output defaults).
2. Environment variables (Production + Preview):
   - `WEB3FORMS_KEY` — the Web3Forms access key the old pages used.
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID` — the live key id the old pages had in their source (D8). Leave it out of Preview.
   - For the offers checkout: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_ALLOW_LIVE=true` (Production only;
     use test keys in Preview).
3. Open the preview URL and check a few pages, `/offers`, `/about.html` (→ 301), `/sitemap.xml`, `/robots.txt`.
4. Merge the PR → production deploy. The previous static deployment stays in Vercel's deployment list.
5. Side effect, intended: the root `api/hr.js` (unprotected HR proxy, D15) is no longer deployed once the root
   directory is `web`.

## 4. LAUNCHPAD — its existing Vercel project (launchpad.origennt.com)

1. Root Directory: **`web-launchpad`**, Framework: Next.js.
2. Keep all existing env vars (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`,
   `RAZORPAY_WEBHOOK_SECRET`, `RESEND_API_KEY`, `REMINDER_FROM_EMAIL`, `CRON_SECRET` — same values) and **add
   `RAZORPAY_ALLOW_LIVE=true`** (D17; without it the new code refuses live keys).
3. Nothing to change in Razorpay (webhook URL is the same) or Supabase (pg_cron job, table).
4. Run `checkout-reminder-migration.sql` in Supabase if it was never run (the new code needs `service_meta`).
5. After deploy: `https://launchpad.origennt.com/api/health` → `{"ok":true,…}`; the checkout should now start
   (on the old deployment every launchpad API crashed).

## 5. HR — its existing Vercel project (hr.origennt.com)

1. Root Directory: **`web-hr`**, Framework: Next.js.
2. Keep the env vars (`HR_SESSION_SECRET`, `HR_APPS_SCRIPT_URL`, `HR_API_SECRET`, `HR_IDENTITY_SIGNING_SECRET` —
   same values; the same `HR_SESSION_SECRET` keeps people logged in).
3. After deploy: logged out, `https://hr.origennt.com/` should go to `/login.html`; log in → dashboard.

## 6. Search Console

Submit `https://origennt.com/sitemap.xml` again (now generated from the real pages: 40 URLs). Old `.html` URLs
answer 301 to the new ones, so existing rankings carry over.

## 7. Rollback

Vercel → Deployments → the last static deployment → **Instant Rollback** (main project); for LAUNCHPAD/HR, set the
root directory back to `launchpad` / `ORIGENNT-HR` and redeploy, or roll back the same way. The old files are still
in the repo, untouched.

## Open choices (not blocking go-live)

Recorded in `docs/MIGRATION_LOG.md` §6. Each is a small change once you decide:
- Google Analytics only on the 9 pages that had it (D6): load it site-wide?
- `/web-digital-v2` enquiry form uses the placeholder Web3Forms key `YOUR_WEB3FORMS_KEY` (messages are lost).
- "AI" features on `/management-consulting` and `/growth-leak-audit` call Anthropic from the browser without a key
  (always fall back).
- `/insights` "Execution Diagnostic" form URL is empty (D9).
- Offers card photos point at `/assets/offers/…` (404, also live) — one-line fix to `/offers/assets/offers/…`.
- `https://origennt.com/assets/origennt-logo-transparent.png` (favicon of brand-book and HR) does not exist (404 live).
- Duplicate pages kept (D7): growth/growth-v2, web-digital/web-digital-v2, contact/contact-us/enquiry, insight/insights.
