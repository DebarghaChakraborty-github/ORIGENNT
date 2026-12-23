/** Shapes shared by the Razorpay API routes and <RazorpayButton>. */

export type CustomerDetails = { name: string; email: string; phone: string };

export type CreateOrderRequest = {
  productId: string;
  customer: CustomerDetails;
  /** Extra context stored on the order (company, city…); strings only, max 15 keys. */
  notes?: Record<string, string>;
};

export type CreateOrderResponse =
  | { ok: true; keyId: string; orderId: string; amount: number; currency: string; name: string; description: string }
  | { ok: false; error: string };

export type VerifyPaymentRequest = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export type VerifyPaymentResponse = { ok: true; verified: boolean } | { ok: false; error: string };
