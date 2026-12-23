import { razorpayConfig, verifyPaymentSignature } from "@/lib/razorpay/server";
import type { VerifyPaymentRequest, VerifyPaymentResponse } from "@/lib/razorpay/types";

const json = (status: number, body: VerifyPaymentResponse) => Response.json(body, { status });

/** POST /api/razorpay/verify — checks the checkout signature returned to the browser after payment. */
export async function POST(request: Request) {
  const config = razorpayConfig();
  if (!config) return json(503, { ok: false, error: "Secure checkout is not configured yet." });

  let body: Partial<VerifyPaymentRequest>;
  try {
    body = (await request.json()) as Partial<VerifyPaymentRequest>;
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
  if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
    return json(400, { ok: false, error: "Missing payment details." });
  }
  return json(200, { ok: true, verified: verifyPaymentSignature(config, orderId, paymentId, signature) });
}
