"use client";

import { useEffect, useRef, useState } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

type Current = { name: string; amtInt: number; desc: string };
type InputRef = React.RefObject<HTMLInputElement | null>;

/**
 * The old #rzpOverlay (same markup, ids and classes). Opened by any element carrying `data-rzp='[name, amtInt, desc]'`
 * (the old `onclick="openRzp(name, amtInt, desc)"` arguments). The key is omitted: it comes from env (decision D8).
 */
export default function RzpModal() {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState<Current | null>(null);
  const company = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const role = useRef<HTMLInputElement>(null);
  const ctcBand = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-rzp]");
      if (!el) return;
      const [name, amtInt, desc] = JSON.parse(el.dataset.rzp!) as [string, number, string];
      setCur({ name, amtInt, desc });
      setOpen(true);
      document.body.style.overflow = "hidden";
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function closeRzp() {
    setOpen(false);
    document.body.style.overflow = "";
  }

  function submit() {
    const v = (r: InputRef) => r.current!.value.trim();
    const companyV = v(company);
    const name = v(nameRef);
    const emailV = v(email);
    const phoneV = v(phone);
    if (!companyV || !name || !emailV || !phoneV) {
      alert("Please fill in all required fields.");
      return;
    }
    const amtPaise = (cur?.amtInt ?? 0) * 100;
    if (amtPaise > 0) {
      const options = {
        amount: amtPaise,
        currency: "INR",
        name: "ORIGENNT Private Limited",
        description: cur?.name,
        image: "https://origennt.com/favicon.ico",
        handler: function (response: { razorpay_payment_id: string }) {
          closeRzp();
          alert(
            "✓ Retainer received — Payment ID: " +
              response.razorpay_payment_id +
              "\n\nYour search is now active. ORIGENNT will contact you at " +
              emailV +
              " within 24 hours to schedule the mandate scoping call.\n\nThis engagement is strictly confidential.",
          );
        },
        prefill: { name, email: emailV, contact: phoneV },
        notes: {
          company: companyV,
          role: role.current!.value,
          ctc: ctcBand.current!.value,
          service: cur?.name,
        },
        theme: { color: "#CC2229" },
        modal: { ondismiss: function () {} },
      };
      openLegacyRazorpay(options);
    } else {
      const msg = encodeURIComponent(
        "Hi ORIGENNT,\n\nConfidential Executive Search Mandate:\nCompany: " +
          companyV +
          "\nContact: " +
          name +
          "\nEmail: " +
          emailV +
          "\nPhone: " +
          phoneV +
          "\nRole: " +
          role.current!.value +
          "\nCTC Band: " +
          ctcBand.current!.value +
          "\n\nPlease treat this as strictly confidential.",
      );
      window.open("https://wa.me/919861168291?text=" + msg, "_blank");
      closeRzp();
    }
  }

  const amt = cur?.amtInt ?? 0;

  return (
    <div
      className={open ? "rzp-overlay open" : "rzp-overlay"}
      id="rzpOverlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRzp();
      }}
    >
      <div className="rzp-box">
        <button className="rzp-close-btn" id="rzpClose" onClick={closeRzp}>
          ×
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: "0", flexWrap: "wrap" }}>
          <div className="rzp-tag" id="rzpTag">
            {cur ? "Executive Search — ORIGENNT" : "Executive Search"}
          </div>
          <div className="rzp-confidential">🔒 Strictly Confidential</div>
        </div>
        <div className="rzp-modal-h" id="rzpH">
          {cur ? cur.name || "Submit Your Mandate" : "Submit Your Mandate"}
        </div>
        <div className="rzp-modal-sub" id="rzpSub">
          {cur
            ? "Your mandate details are shared with ORIGENNT search partners only. Strictly confidential."
            : "Your mandate details are shared with ORIGENNT search partners only. Never disclosed to third parties."}
        </div>
        <div className="rzp-modal-price" id="rzpPrice">
          {!cur ? (
            <>
              <sup>₹</sup>Custom
            </>
          ) : amt > 0 ? (
            <>
              <sup>₹</sup>
              {amt.toLocaleString("en-IN")}
            </>
          ) : (
            <span style={{ fontSize: "22px", letterSpacing: "-.01em" }}>Confidential Mandate</span>
          )}
        </div>
        <div className="rzp-modal-pdesc" id="rzpPDesc">
          {cur
            ? cur.desc || "Response within 24 hours. No obligation."
            : "Retainer payment commences the search immediately. Balance payable at milestones."}
        </div>
        <div className="rzp-fields">
          <input
            ref={company}
            className="rzp-inp"
            id="rzpCompany"
            type="text"
            placeholder="Company / Organisation Name *"
          />
          <input ref={nameRef} className="rzp-inp" id="rzpName" type="text" placeholder="Your Name & Designation *" />
          <input ref={email} className="rzp-inp" id="rzpEmail" type="email" placeholder="Email Address *" />
          <input ref={phone} className="rzp-inp" id="rzpPhone" type="tel" placeholder="Phone Number *" />
          <input
            ref={role}
            className="rzp-inp"
            id="rzpRole"
            type="text"
            placeholder="Role to be Filled (e.g. CFO, VP Sales)"
          />
          <input
            ref={ctcBand}
            className="rzp-inp"
            id="rzpCtcBand"
            type="text"
            placeholder="Approximate CTC Band (e.g. ₹60–80L)"
          />
        </div>
        <button className="rzp-submit" id="rzpBtn" onClick={submit}>
          {cur ? (amt > 0 ? "Pay Retainer & Start Search →" : "Submit Mandate →") : "Proceed →"}
        </button>
        <div className="rzp-secure">
          🔒 Strictly confidential · ORIGENNT Pvt. Ltd. · Companies Act 2013 · Powered by Razorpay
        </div>
      </div>
    </div>
  );
}
