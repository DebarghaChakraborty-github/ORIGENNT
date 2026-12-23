"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

/*
 * The old page's Razorpay booking modal (#rzpModal) and its openRzp()/closeRzp()/#rzpBtn code.
 * The "Book …" buttons in the page carry `data-rzp='[name, displayAmt, amtInt, desc]'` (the arguments of the
 * old inline onclick="openRzp(...)"); one delegated document click listener opens the modal for them.
 */

type Current = { name: string; amtPaise: number };

export default function AuditRzpModal() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Current>({ name: "", amtPaise: 0 });
  const [name, setName] = useState("Audit Name");
  const [desc, setDesc] = useState("Full payment. Engagement confirmed upon receipt.");
  const [price, setPrice] = useState("0");
  const [sub, setSub] = useState("Fill in your details to confirm your audit booking");
  const [tag, setTag] = useState("Audit Booking");
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const noteRef = useRef<HTMLInputElement>(null);
  const currentRef = useRef(current);
  useEffect(() => {
    currentRef.current = current;
  });

  const close = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-rzp]");
      if (!el) return;
      const [n, displayAmt, amtInt, d] = JSON.parse(el.getAttribute("data-rzp") ?? "[]") as [
        string,
        string,
        number,
        string,
      ];
      setCurrent({ name: n, amtPaise: amtInt * 100 });
      setTag(n);
      setName(n);
      setSub("Fill your details to confirm your audit booking");
      setPrice(amtInt > 0 ? displayAmt.replace("₹", "") : "Custom");
      setDesc(d);
      setOpen(true);
      document.body.style.overflow = "hidden";
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const pay = () => {
    const n = nameRef.current?.value.trim() ?? "";
    const email = emailRef.current?.value.trim() ?? "";
    const phone = phoneRef.current?.value.trim() ?? "";
    if (!n || !email || !phone) {
      alert("Please enter your Name, Email, and Phone to continue.");
      return;
    }
    const cur = currentRef.current;
    if (!cur.amtPaise) {
      close();
      alert(
        "Thank you, " +
          n +
          "! Our audit team will contact you at " +
          email +
          " within 24 hours with a custom proposal.",
      );
      return;
    }
    openLegacyRazorpay({
      amount: cur.amtPaise,
      currency: "INR",
      name: "ORIGENNT Private Limited",
      description: cur.name,
      handler: (response: { razorpay_payment_id: string }) => {
        close();
        alert(
          "✓ Payment confirmed!\nPayment ID: " +
            response.razorpay_payment_id +
            "\n\nYour audit engagement will be confirmed within 24 hours. Check your email.",
        );
      },
      prefill: { name: n, email, contact: phone },
      notes: { audit: cur.name, city: cityRef.current?.value ?? "", note: noteRef.current?.value ?? "" },
      theme: { color: "#CC2229" },
      modal: {
        ondismiss: () => {
          console.log("dismissed");
        },
      },
    });
  };

  return (
    <div
      className={open ? "rzp-modal open" : "rzp-modal"}
      id="rzpModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="rzp-box">
        <button className="rzp-close" id="rzpClose" onClick={close}>
          ×
        </button>
        <div className="rzp-plan-tag" id="rzpTag" style={{ background: "var(--red-pale)", color: "var(--red)" }}>
          {tag}
        </div>
        <div className="rzp-h" id="rzpH">
          {name}
        </div>
        <div className="rzp-sub" id="rzpSub">
          {sub}
        </div>
        <div className="rzp-price" id="rzpPrice">
          <sup>₹</sup>
          {price}
        </div>
        <div className="rzp-pdesc" id="rzpPDesc">
          {desc}
        </div>
        <div className="rzp-fields">
          <input
            className="rzp-input"
            id="rzpName"
            type="text"
            placeholder="Your Name / Company Name *"
            required
            ref={nameRef}
          />
          <input
            className="rzp-input"
            id="rzpEmail"
            type="email"
            placeholder="Email Address *"
            required
            ref={emailRef}
          />
          <input className="rzp-input" id="rzpPhone" type="tel" placeholder="Phone Number *" required ref={phoneRef} />
          <input className="rzp-input" id="rzpCity" type="text" placeholder="City / Location" ref={cityRef} />
          <input
            className="rzp-input"
            id="rzpNote"
            type="text"
            placeholder="Brief note about your business (optional)"
            ref={noteRef}
          />
        </div>
        <button className="rzp-btn" id="rzpBtn" onClick={pay}>
          Proceed to Secure Payment →
        </button>
        <div className="rzp-secure">🔒 Secured by Razorpay · 256-bit SSL · GST Invoice Provided</div>
      </div>
    </div>
  );
}
