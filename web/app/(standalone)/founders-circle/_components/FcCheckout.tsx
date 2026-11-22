"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

/*
 * Payment dialog + toast of the old founders_circle.html, kept as deployed (decision D8).
 *
 * The old page did NOT embed a Razorpay key: it POSTed to /api/founders-circle/create-order (a Vercel
 * route that was never deployed), expected { orderId, keyId, amount, currency } back, opened Checkout
 * with key = order.keyId, then POSTed the gateway result to /api/founders-circle/verify-payment.
 * Same endpoints, payloads, options and messages here; `new Razorpay(options).open()` is replaced by
 * openLegacyRazorpay(options) with the key the server returned. The `[data-payment]` buttons live in
 * the (server-rendered) pricing section, so their clicks are delegated from here.
 */

const API = {
  createOrder: "/api/founders-circle/create-order",
  verifyPayment: "/api/founders-circle/verify-payment",
};
const PROCEED = "Continue securely ↗";
const money = (n: number | string) => "₹" + Number(n).toLocaleString("en-IN");

type Order = { orderId?: string; keyId?: string; amount?: number; currency?: string; error?: string };
type Verified = { verified?: boolean; applicationId?: string; error?: string };

export default function FcCheckout() {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("");
  const [title, setTitle] = useState("Continue to payment");
  const [intro, setIntro] = useState(
    "Enter your details so the payment reference can be linked to you. Your payment is not complete until the gateway confirms it.",
  );
  const [showResult, setShowResult] = useState(false);
  const [applicationId, setApplicationId] = useState("");
  const [resultText, setResultText] = useState(
    "Save this code for your records. It is your payment/application reference; membership approval and session participation remain subject to review.",
  );
  const [busy, setBusy] = useState(false);
  const [proceedLabel, setProceedLabel] = useState(PROCEED);
  const [toast, setToast] = useState({ text: "", show: false });
  const pendingAmount = useRef(0);
  const backdrop = useRef<HTMLDivElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const [focusName, setFocusName] = useState(0);

  function showToast(message: string) {
    setToast({ text: message, show: true });
    window.setTimeout(() => setToast((t) => ({ ...t, show: false })), 4200);
  }
  function resetProceed() {
    setBusy(false);
    setProceedLabel(PROCEED);
  }

  useEffect(() => {
    if (focusName) nameInput.current?.focus();
  }, [focusName]);

  useEffect(() => {
    function openCheckout(paymentType: string, amount: string) {
      pendingAmount.current = Number(amount);
      setType(paymentType);
      setTitle(paymentType === "annual" ? "Annual membership payment" : "Individual meetup payment");
      setIntro(
        (paymentType === "annual" ? "Annual Founders’ Circle membership: " : "Individual meetup fee: ") +
          money(amount) +
          ". Enter your details to continue.",
      );
      setShowResult(false);
      setOpen(true);
      setFocusName((n) => n + 1);
    }
    const buttons = Array.from(document.querySelectorAll<HTMLElement>("[data-payment]"));
    const handlers = buttons.map((button) => {
      const handler = () => openCheckout(button.dataset.payment ?? "", button.dataset.amount ?? "");
      button.addEventListener("click", handler);
      return handler;
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      buttons.forEach((b, i) => b.removeEventListener("click", handlers[i]));
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, FormDataEntryValue | number>;
    data.amount = pendingAmount.current;
    data.currency = "INR";
    setBusy(true);
    setProceedLabel("Preparing secure checkout…");
    try {
      const response = await fetch(API.createOrder, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const order = (await response.json().catch(() => ({}))) as Order;
      if (!response.ok) throw new Error(order.error || "Payment setup is not configured yet. Please contact ORIGENNT.");
      if (!order.orderId || !order.keyId || !(window as unknown as { Razorpay?: unknown }).Razorpay)
        throw new Error("The secure payment gateway is not ready. Please contact ORIGENNT.");
      const checkout = openLegacyRazorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "ORIGENNT PRIVATE LIMITED",
        description:
          data.paymentType === "annual" ? "Founders’ Circle annual membership" : "Founders’ Circle individual meetup",
        order_id: order.orderId,
        prefill: { name: data.name, email: data.email, contact: data.phone },
        notes: { payment_type: data.paymentType, applicant_name: data.name, applicant_email: data.email },
        theme: { color: "#c91425" },
        modal: { ondismiss: () => resetProceed() },
        handler: async function (gatewayResult: Record<string, unknown>) {
          try {
            const verifiedResponse = await fetch(API.verifyPayment, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...gatewayResult,
                paymentType: data.paymentType,
                amount: pendingAmount.current,
                name: data.name,
                email: data.email,
                phone: data.phone,
              }),
            });
            const verified = (await verifiedResponse.json().catch(() => ({}))) as Verified;
            if (!verifiedResponse.ok || !verified.verified || !verified.applicationId) {
              throw new Error(
                verified.error ||
                  "Payment verification is pending. Do not pay again yet; contact ORIGENNT with your gateway payment reference.",
              );
            }
            setShowResult(true);
            setApplicationId(verified.applicationId);
            setResultText(
              "Payment verified. Save this unique reference code. It has been recorded by the configured spreadsheet integration. Membership approval or meetup participation remains subject to the applicable review and session terms.",
            );
            resetProceed();
          } catch (err) {
            showToast(
              (err as Error).message ||
                "Payment was received by the gateway but verification needs attention. Please contact ORIGENNT before retrying.",
            );
            resetProceed();
          }
        },
      });
      if (!checkout) {
        // openLegacyRazorpay already alerted (no key / script not loaded) — leave the button usable.
        resetProceed();
        return;
      }
      checkout.on("payment.failed", (failure) => {
        const f = failure as { error?: { description?: string } };
        showToast((f.error && f.error.description) || "Payment failed. Please retry or contact ORIGENNT.");
        resetProceed();
      });
    } catch (err) {
      showToast((err as Error).message || "Payment setup is not available yet.");
      resetProceed();
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(applicationId);
      showToast("Reference code copied.");
    } catch {
      showToast("Please select and copy the reference code manually.");
    }
  }

  return (
    <>
      <div aria-live="polite" className={toast.show ? "fc-toast show" : "fc-toast"} id="fcToast" role="status">
        {toast.text}
      </div>
      <div
        ref={backdrop}
        aria-labelledby="fcDialogTitle"
        aria-modal="true"
        className={open ? "fc-dialog-backdrop open" : "fc-dialog-backdrop"}
        id="fcDialogBackdrop"
        role="dialog"
        onClick={(e) => {
          if (e.target === backdrop.current) setOpen(false);
        }}
      >
        <div className="fc-dialog">
          <h2 id="fcDialogTitle">{title}</h2>
          <p id="fcDialogIntro">{intro}</p>
          <form id="fcCheckoutForm" hidden={showResult} onSubmit={onSubmit}>
            <input id="fcPaymentType" name="paymentType" type="hidden" value={type} />{" "}
            <label htmlFor="fcFullName">Full name</label>
            <input
              ref={nameInput}
              autoComplete="name"
              id="fcFullName"
              maxLength={100}
              name="name"
              placeholder="Your full name"
              required
            />{" "}
            <label htmlFor="fcEmail">Email address</label>
            <input
              autoComplete="email"
              id="fcEmail"
              maxLength={200}
              name="email"
              placeholder="you@company.com"
              required
              type="email"
            />{" "}
            <label htmlFor="fcPhone">Mobile number</label>
            <input
              autoComplete="tel"
              id="fcPhone"
              inputMode="tel"
              maxLength={20}
              name="phone"
              placeholder="+91..."
              required
              type="tel"
            />
            <div className="fc-dialog-actions">
              <button className="fc-button fc-button-light" id="fcCancel" type="button" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button className="fc-button fc-button-primary" id="fcProceed" type="submit" disabled={busy}>
                {proceedLabel}
              </button>
            </div>
          </form>
          <div hidden={!showResult} id="fcPaymentResult">
            <div className="fc-success-code">
              <small>Unique reference code</small>
              <strong id="fcApplicationId">{applicationId}</strong>
            </div>
            <p id="fcPaymentResultText">{resultText}</p>
            <div className="fc-dialog-actions">
              <button className="fc-button fc-button-primary" id="fcCopyCode" type="button" onClick={copyCode}>
                Copy reference
              </button>
              <button
                className="fc-button fc-button-light"
                id="fcCloseResult"
                type="button"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
