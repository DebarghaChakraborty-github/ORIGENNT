import Script from "next/script";

/**
 * Razorpay checkout.js, loaded on page load exactly like the old pages did
 * (`<script src="https://checkout.razorpay.com/v1/checkout.js">`). Pair with `openLegacyRazorpay()`
 * from lib/legacy-razorpay.ts. Decision D8: payments stay as deployed for now; the server-side flow
 * (components/integrations/RazorpayButton.tsx) replaces this later.
 */
export default function LegacyRazorpayScript() {
  return <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />;
}
