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
  const role = useRef<HTMLInputElement>(null);
  const city = useRef<HTMLInputElement>(null);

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
            "✓ Payment confirmed! Payment ID: " +
              response.razorpay_payment_id +
              "\n\nOur team will reach out within 24 hours to begin your engagement.",
          );
        },
        prefill: { name, email: emailV, contact: phoneV },
        notes: { company: companyV, role: role.current!.value, city: city.current!.value },
        theme: { color: "#CC2229" },
      };
      openLegacyRazorpay(options);
    } else {
      const msg = encodeURIComponent(
        `Hi ORIGENNT,\n\nTalent Acquisition Enquiry:\n\nService: ${svc}\nCompany: ${companyV}\nContact: ${name}\nEmail: ${emailV}\nPhone: ${phoneV}\nRole/Requirement: ${role.current!.value}\nCity: ${city.current!.value}`,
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
          {cur ? cur.name : "Talent Acquisition"}
        </div>
        <div className="rzp-h" id="rzpH">
          {cur ? cur.name : "Service Booking"}
        </div>
        <div className="rzp-sub" id="rzpSub">
          {cur
            ? "Fill in your details — our team confirms within 24 hours."
            : "Fill in your details — our team will confirm and begin the engagement within 24 hours."}
        </div>
        <div className="rzp-price" id="rzpPrice">
          <sup>₹</sup>
          {cur && cur.amtInt > 0 ? cur.displayAmt.replace("₹", "") : "Custom"}
        </div>
        <div className="rzp-pdesc" id="rzpPDesc">
          {cur ? cur.desc : "Pricing confirmed after initial scope discussion."}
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
            ref={role}
            className="rzp-input"
            id="rzpRole"
            type="text"
            placeholder="Role(s) you need to hire (e.g. 3 Java Developers)"
          />
          <input ref={city} className="rzp-input" id="rzpCity" type="text" placeholder="City / Location" />
        </div>
        <button className="rzp-btn" id="rzpBtn" onClick={submit}>
          Submit Hiring Requirement →
        </button>
        <div className="rzp-secure">🔒 Your details are confidential · Response within 24 hours</div>
      </div>
    </div>
  );
}
