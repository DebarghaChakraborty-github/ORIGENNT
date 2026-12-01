import { db, json, methodNotAllowed, requireEnv, resumeSignature, safeEqual, sha256 } from "@/lib/launchpad/server";

type Row = {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  service_name: string;
  service_meta: Record<string, unknown> | null;
  amount_paise: number;
  payment_status: string;
  expires_at: string;
  reminder_opt_in: boolean;
  razorpay_order_id: string;
};

/** Port of launchpad/api/resume.js: restores a pending checkout from a signed reminder link. */
export async function GET(request: Request): Promise<Response> {
  if (requireEnv(["SUPABASE_URL", "SUPABASE_SECRET_KEY", "CRON_SECRET"]).length)
    return json(503, { error: "Checkout resume is not configured." });
  const params = new URL(request.url).searchParams;
  const id = String(params.get("draft") ?? "");
  const sig = String(params.get("sig") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id) || !safeEqual(resumeSignature(id), sig))
    return json(400, { error: "Invalid checkout link." });
  try {
    const query = new URLSearchParams({
      select:
        "id,customer_name,customer_email,customer_phone,service_name,service_meta,amount_paise,payment_status,expires_at,reminder_opt_in,razorpay_order_id",
      id: `eq.${id}`,
      payment_status: "eq.pending",
      limit: "1",
    });
    const rows = await db<Row[]>(`launchpad_checkout_drafts?${query.toString()}`);
    const row = Array.isArray(rows) && rows[0];
    if (!row || Date.parse(row.expires_at) <= Date.now())
      return json(410, { error: "This checkout draft has expired or is already complete." });
    const checkoutToken = `${row.id}.${sig}`;
    await db(`launchpad_checkout_drafts?id=eq.${encodeURIComponent(row.id)}&payment_status=eq.pending`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ token_hash: sha256(checkoutToken), updated_at: new Date().toISOString() }),
    });
    return json(200, {
      id: row.id,
      orderId: row.razorpay_order_id,
      checkoutToken,
      keyId: process.env.RAZORPAY_KEY_ID,
      reminderOptIn: row.reminder_opt_in === true,
      name: row.customer_name,
      email: row.customer_email,
      phone: row.customer_phone,
      serviceName: row.service_name,
      meta: row.service_meta || {},
      amountPaise: Number(row.amount_paise),
      expiresAt: row.expires_at,
    });
  } catch {
    return json(500, { error: "Could not restore this checkout. Please select the service again." });
  }
}

const notAllowed = () => methodNotAllowed("GET");
export { notAllowed as POST, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
