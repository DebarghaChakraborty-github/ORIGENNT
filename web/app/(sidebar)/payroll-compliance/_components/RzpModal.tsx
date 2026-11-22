"use client";

import { useEffect, useRef, useState } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

type Current = { name: string; displayAmt: string; amtInt: number; desc: string };
type InputRef = React.RefObject<HTMLInputElement | null>;

/**
 * The old #rzpModal (same markup, ids and classes). Opened by any element carrying `data-rzp='[name, displayAmt,
 * amtInt, desc]'` (the old `onclick="openRzp(name, displayAmt, amtInt, desc)"` arguments).
 */
export default function RzpModal() {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState<Current | null>(null);
  const company = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const emp = useRef<HTMLInputElement>(null);
  const states = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-rzp]");
      if (!el) return;
      const [name, displayAmt, amtInt, desc] = JSON.parse(el.dataset.rzp!) as [string, string, number, string];
      setCur({ name, displayAmt, amtInt, desc });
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
    const svc = cur?.name;
    if (amtPaise > 0) {
      const options = {
        key: "YOUR_RAZORPAY_KEY_ID", // placeholder kept, as on the old page
        amount: amtPaise,
        currency: "INR",
        name: "ORIGENNT Private Limited",
        description: svc,
        handler: function (response: { razorpay_payment_id: string }) {
          closeRzp();
          alert(
            "✓ Payment confirmed! ID: " +
              response.razorpay_payment_id +
              "\n\nORIGENNT will contact you within 24 hours to begin your payroll engagement.",
          );
        },
        prefill: { name, email: emailV, contact: phoneV },
        notes: { company: companyV, employees: emp.current!.value, states: states.current!.value },
        theme: { color: "#CC2229" },
      };
      openLegacyRazorpay(options);
    } else {
      const msg = encodeURIComponent(
        `Hi ORIGENNT,\n\nPayroll & Compliance Enquiry:\n\nService: ${svc}\nCompany: ${companyV}\nContact: ${name}\nEmail: ${emailV}\nPhone: ${phoneV}\nEmployees: ${emp.current!.value}\nStates: ${states.current!.value}`,
      );
      window.open("https://wa.me/919861168291?text=" + msg, "_blank");
      closeRzp();
    }
  }

  return (
    <div
      className={open ? "rzp-modal open" : "rzp-modal"}
      id="rzpModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRzp();
      }}
    >
      <div className="rzp-box">
        <button className="rzp-close" id="rzpClose" onClick={closeRzp}>
          ×
        </button>
        <div className="rzp-tag" id="rzpTag">
          {cur ? cur.name : "Payroll & Compliance"}
        </div>
        <div className="rzp-h" id="rzpH">
          {cur ? cur.name : "Service Booking"}
        </div>
        <div className="rzp-sub" id="rzpSub">
          {cur
            ? "Fill in your details — our team confirms within 24 hours."
            : "Our team confirms and begins engagement within 24 hours."}
        </div>
        <div className="rzp-price" id="rzpPrice">
          <sup>₹</sup>
          {cur && cur.amtInt > 0 ? cur.displayAmt.replace("₹", "") : "Custom"}
        </div>
        <div className="rzp-pdesc" id="rzpPDesc">
          {cur ? cur.desc : "Final scope and pricing confirmed after a brief discovery call."}
        </div>
        <div className="rzp-fields">
          <input
            ref={company}
            className="rzp-input"
            id="rzpCompany"
            type="text"
            placeholder="Company / Organisation Name *"
            required
          />
          <input
            ref={nameRef}
            className="rzp-input"
            id="rzpName"
            type="text"
            placeholder="Your Name & Designation *"
            required
          />
          <input ref={email} className="rzp-input" id="rzpEmail" type="email" placeholder="Email Address *" required />
          <input ref={phone} className="rzp-input" id="rzpPhone" type="tel" placeholder="Phone Number *" required />
          <input
            ref={emp}
            className="rzp-input"
            id="rzpEmp"
            type="number"
            placeholder="Number of Employees on Payroll"
            min="1"
          />
          <input
            ref={states}
            className="rzp-input"
            id="rzpStates"
            type="text"
            placeholder="States of Operation (e.g. Odisha, West Bengal)"
          />
        </div>
        <button className="rzp-btn" id="rzpBtn" onClick={submit}>
          Submit Enquiry →
        </button>
        <div className="rzp-secure">🔒 Confidential · ORIGENNT Pvt. Ltd. · Companies Act 2013 Registered</div>
      </div>
    </div>
  );
}
