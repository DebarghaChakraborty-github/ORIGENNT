import { db, errorStatus, hmac, json, methodNotAllowed, requireEnv, safeEqual } from "@/lib/launchpad/server";

type Entity = { id?: string; order_id?: string; amount?: number; amount_paid?: number };
type WebhookEvent = { event?: string; payload?: { payment?: { entity?: Entity }; order?: { entity?: Entity } } };

/**
 * Port of launchpad/api/razorpay-webhook.js. Razorpay calls https://launchpad.origennt.com/api/razorpay-webhook,
 * which proxy.ts maps here. The signature is checked on the RAW request body, before any JSON parsing.
 */
export async function POST(request: Request): Promise<Response> {
  const missing = requireEnv(["SUPABASE_URL", "SUPABASE_SECRET_KEY", "RAZORPAY_WEBHOOK_SECRET"]);
  if (missing.length) return json(503, { error: "Webhook is not configured." });
  let raw: Buffer;
  try {
    raw = Buffer.from(await request.arrayBuffer());
  } catch {
    return json(400, { error: "Could not read webhook payload." });
  }
  const signature = String(request.headers.get("x-razorpay-signature") ?? "");
  if (!signature || !safeEqual(hmac(raw.toString("utf8"), process.env.RAZORPAY_WEBHOOK_SECRET!), signature))
    return json(401, { error: "Invalid webhook signature." });
  let event: WebhookEvent;
  try {
    event = JSON.parse(raw.toString("utf8")) as WebhookEvent;
  } catch {
    return json(400, { error: "Invalid webhook JSON." });
  }
  const payment = event?.payload?.payment?.entity;
  const order = event?.payload?.order?.entity;
  const orderId = payment?.order_id || order?.id;
  const paymentId = payment?.id || null;
  if (!orderId || !["payment.captured", "order.paid"].includes(String(event.event)))
    return json(200, { received: true, ignored: true });
  try {
    const query = new URLSearchParams({
      select: "id,amount_paise,payment_status",
      razorpay_order_id: `eq.${orderId}`,
      limit: "1",
    });
    const rows = await db<{ id: string; amount_paise: number; payment_status: string }[]>(
      `launchpad_checkout_drafts?${query.toString()}`,
    );
    const draft = Array.isArray(rows) && rows[0];
    if (!draft) return json(200, { received: true, matched: false });
    const capturedAmount = payment?.amount ?? order?.amount_paid ?? order?.amount;
    if (capturedAmount != null && Number(capturedAmount) !== Number(draft.amount_paise)) {
      console.error("Webhook amount mismatch for order", orderId);
      return json(400, { error: "Payment amount did not match the checkout record." });
    }
    if (draft.payment_status !== "paid") {
      await db(`launchpad_checkout_drafts?id=eq.${encodeURIComponent(draft.id)}&payment_status=eq.pending`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          payment_status: "paid",
          razorpay_payment_id: paymentId,
          payment_verified_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }),
      });
    }
    return json(200, { received: true, verified: true });
  } catch (error) {
    console.error("Webhook reconciliation failed", errorStatus(error) || "database");
    return json(500, { error: "Temporary reconciliation error. Razorpay can retry this webhook." });
  }
}

const notAllowed = () => methodNotAllowed("POST");
export { notAllowed as GET, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
