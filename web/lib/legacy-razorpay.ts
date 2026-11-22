/*
 * The old pages' client-side Razorpay checkout, kept as deployed (decision D8 in docs/MIGRATION_LOG.md).
 *
 * The only change: the key ID is no longer hard-coded in each page. The old pages embed the LIVE key
 * (rzp_live_…); here it comes from NEXT_PUBLIC_RAZORPAY_KEY_ID, which is left unset in local development
 * so nobody can make a real payment while testing. Set it to the same live key at go-live and the
 * behaviour is identical to today. (payroll-compliance.html used the placeholder "YOUR_RAZORPAY_KEY_ID";
 * that page passes its own key to keep its behaviour.)
 *
 * To be replaced by the server-side flow (RazorpayButton + /api/razorpay/*) when payments are revisited.
 */

export const LEGACY_RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "";

/** Options as the old pages passed them to `new Razorpay(options)`. `key` defaults to the env key. */
export type LegacyRazorpayOptions = Record<string, unknown> & { key?: string };

type RazorpayInstance = { open: () => void; on: (event: string, cb: (response: unknown) => void) => void };
type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayInstance;

/** `new Razorpay(options).open()` — returns the instance (for `.on("payment.failed", …)`), or null if not possible. */
export function openLegacyRazorpay(options: LegacyRazorpayOptions): RazorpayInstance | null {
  const key = options.key ?? LEGACY_RAZORPAY_KEY_ID;
  const Razorpay = (window as unknown as { Razorpay?: RazorpayConstructor }).Razorpay;
  if (!key) {
    console.warn("[razorpay] NEXT_PUBLIC_RAZORPAY_KEY_ID is not set — checkout disabled in this build (decision D8).");
    window.alert("Online payment is not enabled in this build yet. Please contact ORIGENNT to complete your booking.");
    return null;
  }
  if (!Razorpay) {
    window.alert("Payment gateway is still loading. Please try again in a moment.");
    return null;
  }
  const instance = new Razorpay({ ...options, key });
  instance.open();
  return instance;
}
