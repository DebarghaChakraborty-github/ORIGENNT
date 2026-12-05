import { catalog } from "@/lib/razorpay/catalog";
import { createOrder, razorpayConfig } from "@/lib/razorpay/server";
import type { CreateOrderRequest, CreateOrderResponse } from "@/lib/razorpay/types";

const json = (status: number, body: CreateOrderResponse) => Response.json(body, { status });
const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .trim()
    .slice(0, max);

/** POST /api/razorpay/order — creates a Razorpay order for a catalog item (price decided here, never by the browser). */
export async function POST(request: Request) {
  const config = razorpayConfig();
  if (!config) return json(503, { ok: false, error: "Secure checkout is not configured yet. Please try again later." });

  let body: Partial<CreateOrderRequest>;
  try {
    body = (await request.json()) as Partial<CreateOrderRequest>;
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  const productId = clean(body.productId, 64);
  const item = Object.hasOwn(catalog, productId) ? catalog[productId] : undefined;
  if (!item || (item.testOnly && !config.isTest))
    return json(400, { ok: false, error: "This item cannot be booked online." });

  const name = clean(body.customer?.name, 120);
  const email = clean(body.customer?.email, 254);
  const phone = clean(body.customer?.phone, 32);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, "").length < 7) {
    return json(400, { ok: false, error: "Please provide a valid name, email and phone number." });
  }

  const extra = Object.fromEntries(
    Object.entries(body.notes ?? {})
      .slice(0, 10)
      .map(([k, v]) => [clean(k, 40), clean(v, 250)]),
  );

  try {
    const order = await createOrder(config, {
      amount: item.amountPaise,
      currency: item.currency,
      receipt: `web_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`.slice(0, 40),
      notes: {
        ...extra,
        product_id: productId,
        product_name: item.name,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
      },
    });
    return json(200, {
      ok: true,
      keyId: config.keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      name: item.name,
      description: item.description,
    });
  } catch (error) {
    console.error("[razorpay] order creation failed", error instanceof Error ? error.message : error);
    return json(502, { ok: false, error: "Unable to create a payment order. Please retry." });
  }
}
