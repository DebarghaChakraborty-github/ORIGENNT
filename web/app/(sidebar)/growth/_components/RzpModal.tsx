"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

/**
 * The old growth pages' "RZP" modal + checkout (openRzp / closeRzp / processRzp), kept as deployed (decision D8).
 * Buttons (OpenRzpButton) tell the modal what to show through a window event; the modal owns the state.
 */
const EVENT = "origennt:open-rzp";
const WA = "https://wa.me/919861168291?text=";

export function OpenRzpButton({
  label,
  amount,
  className,
  style,
  children,
}: {
  label: string;
  amount: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <button
      className={className}
      style={style}
      onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: { label, amount } }))}
    >
      {children}
    </button>
  );
}

/** Old submitCta(): validate, then open a WhatsApp message. Inputs are the server-rendered #ctaN/#ctaC/... */
export function CtaSubmitButton({ children }: { children: ReactNode }) {
  const v = (id: string) => (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).value;
  return (
    <button
      className="cta-submit"
      onClick={() => {
        const n = v("ctaN").trim();
        const c = v("ctaC").trim();
        const e = v("ctaE").trim();
        const p = v("ctaP").trim();
        if (!n || !c || !e || !p) {
          alert("Please fill in name, business, email and phone.");
          return;
        }
        const msg = encodeURIComponent(
          "Hi ORIGENNT Growth,\n\nFree Growth Consultation Request\n\nName: " +
            n +
            "\nBusiness: " +
            c +
            "\nEmail: " +
            e +
            "\nPhone: " +
            p +
            "\nEngagement Level: " +
            v("ctaL") +
            "\nRevenue: " +
            v("ctaR") +
            "\nChallenge: " +
            v("ctaCh"),
        );
        window.open(WA + msg, "_blank");
      }}
    >
      {children}
    </button>
  );
}

export default function RzpModal() {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState(0);
  const company = useRef<HTMLInputElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const rev = useRef<HTMLSelectElement>(null);
  const challenge = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ label: string; amount: number }>).detail;
      setLabel(d.label);
      setAmount(d.amount);
      setOpen(true);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  function process() {
    const co = company.current!.value.trim();
    const nm = name.current!.value.trim();
    const em = email.current!.value.trim();
    const ph = phone.current!.value.trim();
    if (!co || !nm || !em || !ph) {
      alert("Please fill in all required fields.");
      return;
    }
    const revenue = rev.current!.value;
    const chal = challenge.current!.value;
    if (amount > 0) {
      // `key` omitted on purpose: openLegacyRazorpay() supplies it from env (decision D8).
      const options = {
        amount: amount * 100,
        currency: "INR",
        name: "ORIGENNT Private Limited",
        description: label,
        handler: function (r: { razorpay_payment_id: string }) {
          close();
          alert(
            "✓ Payment confirmed!\nPayment ID: " +
              r.razorpay_payment_id +
              "\n\nORIGENNT will contact " +
              em +
              " within 48 hours to begin your engagement.",
          );
        },
        prefill: { name: nm, email: em, contact: ph },
        notes: { company: co, revenue, challenge: chal, service: label },
        theme: { color: "#CC2229" },
      };
      if (typeof (window as unknown as { Razorpay?: unknown }).Razorpay !== "undefined") {
        openLegacyRazorpay(options);
      } else {
        const msg = encodeURIComponent(
          "Hi ORIGENNT Growth,\n\nEngagement Enquiry\n\nBusiness: " +
            co +
            "\nName: " +
            nm +
            "\nEmail: " +
            em +
            "\nPhone: " +
            ph +
            "\nService: " +
            label +
            "\nRevenue: " +
            revenue +
            "\nChallenge: " +
            chal,
        );
        window.open(WA + msg, "_blank");
        close();
      }
    } else {
      const msg = encodeURIComponent(
        "Hi ORIGENNT Growth,\n\nFree Growth Consultation Request\n\nBusiness: " +
          co +
          "\nName: " +
          nm +
          "\nEmail: " +
          em +
          "\nPhone: " +
          ph +
          "\nRevenue: " +
          revenue +
          "\nChallenge: " +
          chal,
      );
      window.open(WA + msg, "_blank");
      close();
    }
  }

  return (
    <div
      className="rzp-overlay"
      id="rzpOverlay"
      style={{
        display: open ? "flex" : "none",
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.78)",
        zIndex: 9000,
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="rzp-box">
        <button className="rzp-close-btn" onClick={close}>
          ×
        </button>
        <div className="rzp-tag-label" id="rzpTag">
          ORIGENNT Growth
        </div>
        <div className="rzp-modal-h" id="rzpH">
          {label || "Book Your Growth Engagement"}
        </div>
        <div className="rzp-modal-sub" id="rzpSub">
          {!label || amount === 0
            ? "Our Growth team will reach out within 48 hours."
            : "Engagement confirmed within 48 hours of payment."}
        </div>
        <div className="rzp-modal-price" id="rzpPrice">
          {!label ? (
            "Complimentary"
          ) : amount > 0 ? (
            <>
              <sup>₹</sup>
              {amount.toLocaleString("en-IN")}
            </>
          ) : (
            <span style={{ fontSize: "20px", fontFamily: "Outfit,sans-serif", fontWeight: 300 }}>Complimentary</span>
          )}
        </div>
        <div className="rzp-modal-pdesc" id="rzpPDesc">
          {!label
            ? "Fill in your details below to confirm."
            : amount > 0
              ? label + " — fill in details to confirm."
              : "Free consultation — no obligation."}
        </div>
        <div className="rzp-fields">
          <div className="rzp-row">
            <input ref={company} type="text" className="rzp-inp" id="rzpCompany" placeholder="Business Name *" />
            <input ref={name} type="text" className="rzp-inp" id="rzpName" placeholder="Your Name *" />
          </div>
          <div className="rzp-row">
            <input ref={email} type="email" className="rzp-inp" id="rzpEmail" placeholder="Email *" />
            <input ref={phone} type="tel" className="rzp-inp" id="rzpPhone" placeholder="Phone *" />
          </div>
          <select ref={rev} className="rzp-sel" id="rzpRev">
            <option>Under ₹50,000/month</option>
            <option>₹50K–₹2L/month</option>
            <option>₹2L–₹5L/month</option>
            <option>₹5L–₹10L/month</option>
            <option>Above ₹10L/month</option>
          </select>
          <input
            ref={challenge}
            type="text"
            className="rzp-inp"
            id="rzpChallenge"
            placeholder="Biggest challenge right now?"
          />
        </div>
        <button className="rzp-submit" onClick={process}>
          <span>Confirm →</span>
          <span>→</span>
        </button>
        <div className="rzp-secure">🔒 ORIGENNT Private Limited · GST invoice within 24hr · Powered by Razorpay</div>
      </div>
    </div>
  );
}
