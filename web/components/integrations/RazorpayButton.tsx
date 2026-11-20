"use client";

import { useState, type ReactNode } from "react";
import type { CreateOrderResponse, CustomerDetails, VerifyPaymentResponse } from "@/lib/razorpay/types";

const CHECKOUT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

type RazorpaySuccess = { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string };
type RazorpayInstance = { open: () => void; on: (event: string, cb: (response: unknown) => void) => void };
type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayInstance;
declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

let checkoutScript: Promise<RazorpayConstructor> | null = null;
/** Loads checkout.js once, on first use (not on page load). */
function loadCheckout(): Promise<RazorpayConstructor> {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  checkoutScript ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = CHECKOUT_SRC;
    script.async = true;
    script.onload = () => (window.Razorpay ? resolve(window.Razorpay) : reject(new Error("Razorpay unavailable")));
    script.onerror = () => {
      checkoutScript = null;
      reject(new Error("Could not load Razorpay checkout"));
    };
    document.head.appendChild(script);
  });
  return checkoutScript;
}

export type PaymentResult = { paymentId: string; orderId: string; verified: boolean };

type Props = {
  /** Key in lib/razorpay/catalog.ts — the price comes from the server, never from this prop. */
  productId: string;
  /** Called before checkout to get the buyer's details (e.g. from the page's own form). Return null to cancel. */
  getCustomer: () => CustomerDetails | null;
  notes?: Record<string, string>;
  className?: string;
  children: ReactNode;
  themeColor?: string;
  onSuccess?: (result: PaymentResult) => void;
  onError?: (message: string) => void;
};

/**
 * Pay button: creates the order server-side (/api/razorpay/order), loads checkout.js on click,
 * opens Razorpay Checkout, then verifies the signature server-side (/api/razorpay/verify).
 * Test keys only until cutover (see lib/razorpay/server.ts).
 */
export default function RazorpayButton({
  productId,
  getCustomer,
  notes,
  className,
  children,
  themeColor = "#CC2229",
  onSuccess,
  onError,
}: Props) {
  const [busy, setBusy] = useState(false);

  async function pay() {
    const customer = getCustomer();
    if (!customer) return;
    setBusy(true);
    try {
      const [Razorpay, orderResponse] = await Promise.all([
        loadCheckout(),
        fetch("/api/razorpay/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, customer, notes }),
        }).then((r) => r.json() as Promise<CreateOrderResponse>),
      ]);
      if (!orderResponse.ok) throw new Error(orderResponse.error);

      const checkout = new Razorpay({
        key: orderResponse.keyId,
        order_id: orderResponse.orderId,
        amount: orderResponse.amount,
        currency: orderResponse.currency,
        name: "ORIGENNT Private Limited",
        description: orderResponse.name,
        prefill: { name: customer.name, email: customer.email, contact: customer.phone },
        notes,
        theme: { color: themeColor },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (response: RazorpaySuccess) => {
          const verify = (await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          })
            .then((r) => r.json())
            .catch(() => ({ ok: false, error: "Verification failed" }))) as VerifyPaymentResponse;
          setBusy(false);
          onSuccess?.({
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            verified: verify.ok && verify.verified,
          });
        },
      });
      checkout.on("payment.failed", () => {
        setBusy(false);
        onError?.("The payment did not go through. No money was taken; please try again.");
      });
      checkout.open();
    } catch (error) {
      setBusy(false);
      onError?.(error instanceof Error ? error.message : "Payment could not be started.");
    }
  }

  return (
    <button type="button" className={className} onClick={pay} disabled={busy} aria-busy={busy}>
      {children}
    </button>
  );
}
