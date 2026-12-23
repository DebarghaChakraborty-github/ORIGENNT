import { createHmac, timingSafeEqual } from "node:crypto";
import { razorpayConfig } from "@/lib/razorpay/server";
import { razorpayRequest, type RazorpayOrderEntity, type RazorpayPaymentEntity } from "@/lib/razorpay/rest";
import { amountFor, findOffer, isChoice, json, readBody } from "@/lib/offers/server";

/**
 * Port of offers/api/verify-payment.js: checks the checkout signature, then fetches the order and payment from
 * Razorpay and only confirms when offer, choice, amount, currency and "captured" status all match.
 */
export async function POST(request: Request): Promise<Response> {
  const config = razorpayConfig();
  if (!config) return json(503, { error: "Payment verification is not configured." });
  try {
    const {
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature,
      offerId,
      choice,
    } = await readBody(request);
    if (!orderId || !paymentId || !signature || !offerId || !isChoice(choice))
      return json(400, { verified: false, error: "Required payment verification details are missing." });
    const expected = createHmac("sha256", config.keySecret).update(`${orderId}|${paymentId}`).digest("hex");
    const actualBuf = Buffer.from(String(signature));
    const expectedBuf = Buffer.from(expected);
    if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf))
      return json(400, { verified: false, error: "Payment signature verification failed." });
    const offer = findOffer(offerId);
    if (!offer) return json(400, { verified: false, error: "Unknown offer." });
    const expectedAmount = Math.round(amountFor(offer, choice) * 100);
    const [order, payment] = await Promise.all([
      razorpayRequest<RazorpayOrderEntity>(
        config.keyId,
        config.keySecret,
        `orders/${encodeURIComponent(String(orderId))}`,
      ),
      razorpayRequest<RazorpayPaymentEntity>(
        config.keyId,
        config.keySecret,
        `payments/${encodeURIComponent(String(paymentId))}`,
      ),
    ]);
    const notes = (order.notes && !Array.isArray(order.notes) ? order.notes : {}) as Record<string, string>;
    if (
      order.id !== orderId ||
      order.currency !== "INR" ||
      order.amount !== expectedAmount ||
      notes.offer_id !== offerId ||
      notes.payment_choice !== choice ||
      payment.order_id !== orderId ||
      payment.amount !== expectedAmount ||
      payment.currency !== "INR" ||
      payment.status !== "captured"
    )
      return json(400, { verified: false, error: "The payment details do not match this booking." });
    return json(200, {
      verified: true,
      paymentId,
      orderId,
      status: payment.status,
      amount: payment.amount,
      currency: payment.currency,
    });
  } catch (error) {
    console.error("Razorpay verification failed", error instanceof Error ? error.message : error);
    return json(502, {
      verified: false,
      error: "Unable to verify this payment right now. Keep your payment ID and contact ORIGENNT.",
    });
  }
}

const notAllowed = () => json(405, { error: "Method not allowed." });
export { notAllowed as GET, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
