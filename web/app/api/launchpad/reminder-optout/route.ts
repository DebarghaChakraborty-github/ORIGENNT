import { db, html, methodNotAllowed, requireEnv, safeEqual, unsubscribeSignature } from "@/lib/launchpad/server";

/**
 * Port of launchpad/api/reminder-optout.js — the unsubscribe link in every reminder email
 * (https://launchpad.origennt.com/api/reminder-optout?id=…&sig=…, mapped here by proxy.ts).
 */
export async function GET(request: Request): Promise<Response> {
  if (requireEnv(["SUPABASE_URL", "SUPABASE_SECRET_KEY", "CRON_SECRET"]).length)
    return html(
      503,
      "<h1>Unsubscribe is temporarily unavailable</h1><p>Please email admin@origennt.com to opt out.</p>",
    );
  const params = new URL(request.url).searchParams;
  const id = String(params.get("id") ?? "");
  const sig = String(params.get("sig") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id) || !safeEqual(unsubscribeSignature(id), sig))
    return html(400, "<h1>Invalid unsubscribe link</h1><p>Please use the latest reminder email.</p>");
  try {
    await db(`launchpad_checkout_drafts?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        reminder_opt_in: false,
        reminder_opted_out_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }),
    });
    return html(
      200,
      '<main style="font:16px Arial,sans-serif;max-width:600px;margin:12vh auto;padding:24px;color:#111"><h1>You are unsubscribed</h1><p>LAUNCHPAD checkout reminder emails have been turned off for this checkout.</p><p>You can still visit <a href="https://launchpad.origennt.com/">LAUNCHPAD</a> whenever you are ready.</p></main>',
    );
  } catch {
    return html(
      500,
      "<h1>Could not process this request</h1><p>Please email admin@origennt.com and ask to stop checkout reminders.</p>",
    );
  }
}

const notAllowed = () => methodNotAllowed("GET");
export { notAllowed as POST, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
