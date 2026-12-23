import { razorpayConfig } from "@/lib/razorpay/server";
import { razorpayRequest } from "@/lib/razorpay/rest";
import { amountFor, findOffer, isChoice, json, readBody } from "@/lib/offers/server";

/**
 * Port of offers/api/create-order.js. The offers page has always called /api/offers/create-order, but the old
 * function sat at offers/api/create-order.js, which Vercel never served at that path (404 on the live site) —
 * this route makes the page's checkout reach its backend. Prices come from lib/offers/catalog.ts only.
 */
export async function POST(request: Request): Promise<Response> {
  const config = razorpayConfig(); // RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET; live keys need RAZORPAY_ALLOW_LIVE=true (D17)
  if (!config) return json(503, { error: "Secure checkout is not configured yet. Please try again later." });
  try {
    const { offerId, choice, customer } = (await readBody(request)) as {
      offerId?: unknown;
      choice?: unknown;
      customer?: { name?: unknown; email?: unknown; phone?: unknown };
    };
    const offer = findOffer(offerId);
    if (!offer) return json(400, { error: "This offer cannot be booked online." });
    if (!isChoice(choice)) return json(400, { error: "Choose full payment, 50% payment or ₹999 booking." });
    const amountRupees = amountFor(offer, choice);
    const amountPaise = Math.round(amountRupees * 100);
    const name = String(customer?.name || "")
      .trim()
      .slice(0, 120);
    const email = String(customer?.email || "")
      .trim()
      .slice(0, 254);
    const phone = String(customer?.phone || "")
      .trim()
      .slice(0, 32);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length < 7)
      return json(400, { error: "Please provide a valid name, email and phone number." });
    const order = await razorpayRequest<{ id: string; amount: number; currency: string }>(
      config.keyId,
      config.keySecret,
      "orders",
      {
        method: "POST",
        body: JSON.stringify({
          amount: amountPaise,
          currency: "INR",
          receipt: `ofr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`.slice(0, 40),
          notes: {
            source: "ORIGENNT October Offers",
            offer_id: offerId,
            offer_name: offer.name,
            payment_choice: choice,
            amount_rupees: String(amountRupees),
            mrp_reference: String(offer.mrp),
            customer_name: name,
            customer_email: email,
            customer_phone: phone,
          },
        }),
      },
    );
    return json(200, {
      keyId: config.keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      choice,
    });
  } catch (error) {
    console.error("Razorpay order creation failed", error instanceof Error ? error.message : error);
    return json(502, { error: "Unable to create a payment order. Please retry." });
  }
}

const notAllowed = () => json(405, { error: "Method not allowed." });
export { notAllowed as GET, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
