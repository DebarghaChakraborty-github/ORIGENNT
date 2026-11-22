"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

/*
 * The old page's booking modal (#rzpOverlay) and its openRzp(name, amount, desc) function.
 * Every "Book…" button on the page calls openRzp(); paid amounts go to Razorpay (decision D8: same options,
 * key from env via openLegacyRazorpay), amount 0 ("Discovery Call") opens WhatsApp with the form details.
 */

const OPEN_EVENT = "mc:open-rzp";
type OpenDetail = { name: string; amtInt: number; desc: string };

/** Old openRzp(name, amtInt, desc). `desc` was accepted but never used by the old script. */
export function openRzp(name: string, amtInt: number, desc: string) {
  window.dispatchEvent(new CustomEvent<OpenDetail>(OPEN_EVENT, { detail: { name, amtInt, desc } }));
}

type ButtonProps = {
  name: string;
  amount: number;
  desc: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** A button with the old inline `onclick="openRzp(…)"`. */
export function RzpButton({ name, amount, desc, className, style, children }: ButtonProps) {
  return (
    <button className={className} style={style} onClick={() => openRzp(name, amount, desc)}>
      {children}
    </button>
  );
}

type Modal = { name: string; amtInt: number } | null;

export function RzpModal() {
  const [current, setCurrent] = useState<Modal>(null);
  const [open, setOpen] = useState(false);
  const company = useRef<HTMLInputElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const revenue = useRef<HTMLSelectElement>(null);
  const challenge = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const { name, amtInt } = (e as CustomEvent<OpenDetail>).detail;
      setCurrent({ name, amtInt });
      setOpen(true);
      document.body.style.overflow = "hidden";
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      document.body.style.overflow = "";
    };
  }, []);

  function closeRzp() {
    setOpen(false);
    document.body.style.overflow = "";
  }

  function proceed() {
    const c = company.current!.value.trim();
    const n = name.current!.value.trim();
    const em = email.current!.value.trim();
    const ph = phone.current!.value.trim();
    if (!c || !n || !em || !ph) {
      alert("Please fill in all required fields.");
      return;
    }
    const rzpCurrent = current ?? { name: undefined, amtInt: undefined };
    const amtPaise = rzpCurrent.amtInt === undefined ? undefined : rzpCurrent.amtInt * 100;
    if (amtPaise !== undefined && amtPaise > 0) {
      openLegacyRazorpay({
        amount: amtPaise,
        currency: "INR",
        name: "ORIGENNT Private Limited",
        description: rzpCurrent.name,
        image: "https://origennt.com/favicon.ico",
        handler: function (response: { razorpay_payment_id: string }) {
          closeRzp();
          alert(
            "✓ Payment confirmed!\nPayment ID: " +
              response.razorpay_payment_id +
              "\n\nYour ORIGENNT consulting engagement begins within 48 hours. We will contact you at " +
              em +
              " with your engagement brief and consultant assignment.",
          );
        },
        prefill: { name: n, email: em, contact: ph },
        notes: {
          company: c,
          revenue: revenue.current!.value,
          challenge: challenge.current!.value,
          service: rzpCurrent.name,
        },
        theme: { color: "#CC2229" },
      });
    } else {
      const msg = encodeURIComponent(
        "Hi ORIGENNT,\n\nManagement Consulting — Discovery Call Request\n\nCompany: " +
          c +
          "\nContact: " +
          n +
          "\nEmail: " +
          em +
          "\nPhone: " +
          ph +
          "\nRevenue: " +
          revenue.current!.value +
          "\nChallenge: " +
          challenge.current!.value,
      );
      window.open("https://wa.me/919861168291?text=" + msg, "_blank");
      closeRzp();
    }
  }

  const paid = current ? current.amtInt > 0 : null;
  return (
    <div
      className={`rzp-overlay${open ? " open" : ""}`}
      id="rzpOverlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRzp();
      }}
    >
      <div className="rzp-modal">
        <div className="rzp-modal-head">
          <div className="rzp-modal-tag" id="rzpTag">
            ORIGENNT — Management Consulting
          </div>
          <div className="rzp-modal-h" id="rzpH">
            {current ? current.name : "Practice Name"}
          </div>
          <div className="rzp-modal-sub" id="rzpSub">
            {paid === null
              ? "Engagement begins within 48 hours of payment."
              : paid
                ? "Your engagement begins within 48 hours of payment confirmation."
                : "Our consulting team will reach out within 48 hours to schedule your call."}
          </div>
          <button className="rzp-close" id="rzpClose" onClick={closeRzp}>
            ✕
          </button>
        </div>
        <div className="rzp-modal-body">
          <div className="rzp-price-row">
            <div className="rzp-price-lbl">Monthly Retainer</div>
            <div className="rzp-price-val" id="rzpPrice">
              {paid === null ? (
                "₹55,000"
              ) : paid ? (
                "₹" + current!.amtInt.toLocaleString("en-IN")
              ) : (
                <span style={{ fontSize: "20px" }}>Complimentary</span>
              )}
            </div>
          </div>
          <div className="rzp-field">
            <label className="rzp-label">Company Name *</label>
            <input
              type="text"
              className="rzp-input"
              id="rzpCompany"
              placeholder="Your organisation name"
              ref={company}
            />
          </div>
          <div className="rzp-field">
            <label className="rzp-label">Your Name *</label>
            <input type="text" className="rzp-input" id="rzpName" placeholder="Point of contact" ref={name} />
          </div>
          <div className="rzp-field">
            <label className="rzp-label">Email Address *</label>
            <input
              type="email"
              className="rzp-input"
              id="rzpEmail"
              placeholder="For engagement confirmation"
              ref={email}
            />
          </div>
          <div className="rzp-field">
            <label className="rzp-label">Phone Number *</label>
            <input type="tel" className="rzp-input" id="rzpPhone" placeholder="+91" ref={phone} />
          </div>
          <div className="rzp-field">
            <label className="rzp-label">Annual Revenue (approx.)</label>
            <select className="rzp-input rzp-select" id="rzpRevenue" ref={revenue}>
              <option>Under ₹1 Cr</option>
              <option>₹1–5 Cr</option>
              <option>₹5–20 Cr</option>
              <option>₹20–50 Cr</option>
              <option>Above ₹50 Cr</option>
            </select>
          </div>
          <div className="rzp-field">
            <label className="rzp-label">Primary Challenge (optional)</label>
            <input
              type="text"
              className="rzp-input"
              id="rzpChallenge"
              placeholder="What's the biggest problem we'd be solving?"
              ref={challenge}
            />
          </div>
          <button className="rzp-btn" id="rzpBtn" onClick={proceed}>
            {paid === null ? "Proceed →" : paid ? "Proceed to Payment →" : "Request Discovery Call →"}
          </button>
        </div>
      </div>
    </div>
  );
}
