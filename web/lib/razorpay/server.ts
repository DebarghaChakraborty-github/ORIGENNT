import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export type RazorpayConfig = { keyId: string; keySecret: string; isTest: boolean };

/**
 * Reads RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET. Until cutover only test keys (rzp_test_…) are
 * accepted; live keys need RAZORPAY_ALLOW_LIVE=true. Returns null when not configured.
 */
export function razorpayConfig(): RazorpayConfig | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) return null;
  const isTest = keyId.startsWith("rzp_test_");
  if (!isTest && process.env.RAZORPAY_ALLOW_LIVE !== "true") {
    console.error("[razorpay] Live key refused: set RAZORPAY_ALLOW_LIVE=true only at cutover.");
    return null;
  }
  return { keyId, keySecret, isTest };
}

export type RazorpayOrder = { id: string; amount: number; currency: string; receipt: string; status: string };

/** Creates an order through the Razorpay Orders API (no SDK needed). */
export async function createOrder(
  config: RazorpayConfig,
  input: { amount: number; currency: string; receipt: string; notes: Record<string, string> },
): Promise<RazorpayOrder> {
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + Buffer.from(`${config.keyId}:${config.keySecret}`).toString("base64"),
    },
    body: JSON.stringify(input),
    cache: "no-store",
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Razorpay order failed (${response.status}): ${detail.slice(0, 300)}`);
  }
  return (await response.json()) as RazorpayOrder;
}

function safeEqualHex(a: string, b: string): boolean {
  const x = Buffer.from(a, "utf8");
  const y = Buffer.from(b, "utf8");
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Checkout signature: HMAC-SHA256(order_id + "|" + payment_id, key_secret). */
export function verifyPaymentSignature(
  config: RazorpayConfig,
  orderId: string,
  paymentId: string,
  signature: string,
): boolean {
  const expected = createHmac("sha256", config.keySecret).update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqualHex(expected, signature);
}

/** Webhook signature: HMAC-SHA256(raw request body, webhook secret). Pass the raw body, not parsed JSON. */
export function verifyWebhookSignature(
  rawBody: string,
  signature: string,
  secret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "",
): boolean {
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqualHex(expected, signature);
}
