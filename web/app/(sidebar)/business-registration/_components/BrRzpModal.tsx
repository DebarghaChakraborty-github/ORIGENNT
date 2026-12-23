"use client";

import { useEffect, useRef, useState } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";
import { OPEN_RZP_EVENT, type OpenRzpDetail } from "./rzp-events";

/* The old page's Razorpay modal (openRzp / closeRzp / #rzpBtn handler), kept as deployed (decision D8). */

const PKG_INCL: Record<string, string[]> = {
  "Private Limited Company Registration": [
    "DIN for all directors",
    "DSC procurement",
    "Name availability check (MCA)",
    "MoA + AoA drafting",
    "SPICe+ filing with ROC",
    "Certificate of Incorporation",
    "Company PAN + TAN",
    "GST registration guidance",
    "Bank account documentation",
    "12-month compliance calendar",
  ],
  "LLP Registration": [
    "DPIN for designated partners",
    "DSC procurement",
    "Name reservation (RUN-LLP)",
    "FiLLiP form filing",
    "LLP Agreement drafting",
    "Certificate of Incorporation",
    "LLP PAN + TAN",
    "GST guidance",
    "Compliance calendar",
  ],
  "OPC Registration": [
    "DIN + DSC for director",
    "Nominee appointment guidance",
    "Name reservation + MCA filing",
    "MoA + AoA drafting",
    "Certificate of Incorporation",
    "Company PAN + TAN",
    "GST guidance",
    "Compliance calendar",
  ],
  "Proprietorship Setup": [
    "Udyam / MSME registration",
    "GST registration (if applicable)",
    "Business name guidance",
    "Current account documentation",
    "Invoice + quotation templates",
    "Compliance calendar (12 months)",
  ],
  "Partnership Firm Registration": [
    "Partnership Deed drafting",
    "Firm registration with Registrar",
    "PAN application for firm",
    "GST guidance",
    "MSME registration",
    "Bank account documentation",
  ],
  "Section 8 Company Registration": [
    "MCA Section 8 license application",
    "MoA + AoA with charitable objects",
    "ROC filing + incorporation",
    "12A and 80G registration guidance",
    "Darpan portal registration",
    "Compliance calendar",
  ],
  "Nidhi Company Registration": [
    "Incorporation as Public Limited",
    "Nidhi Rules compliance setup",
    "NDH filing guidance",
    "MoA with Nidhi objectives",
    "Member compliance framework",
  ],
  "Producer Company Registration": [
    "SPICe+ filing under Sec. 465",
    "MoA + AoA with producer objects",
    "Member share structure",
    "Certificate of Incorporation",
    "PAN + TAN + bank guidance",
  ],
  "Premium Registration + Business Launch": [
    "Full registration of chosen entity",
    "GST registration",
    "MSME / Udyam registration",
    "Logo + business card design",
    "Business email (Google Workspace)",
    "One-page website / landing page",
    "WhatsApp Business setup",
    "30-day launch consulting",
    "12-month compliance calendar",
  ],
};

function setBodyOverflow(v: string) {
  document.body.style.overflow = v;
}

export default function BrRzpModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Register Your Business");
  const [amtInt, setAmtInt] = useState(9999);
  const [desc, setDesc] = useState("");
  const [fields, setFields] = useState({ name: "", phone: "", email: "", business: "", city: "" });
  // old: rzpCurrent = {name, amtPaise}
  const current = useRef<{ name: string; amtPaise: number }>({ name: "", amtPaise: 0 });

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<OpenRzpDetail>).detail;
      current.current = { name: d.name, amtPaise: d.amtInt * 100 };
      setName(d.name);
      setAmtInt(d.amtInt);
      setDesc(d.desc);
      setOpen(true);
      setBodyOverflow("hidden");
    };
    window.addEventListener(OPEN_RZP_EVENT, onOpen);
    return () => {
      window.removeEventListener(OPEN_RZP_EVENT, onOpen);
      setBodyOverflow("");
    };
  }, []);

  function closeRzp() {
    setOpen(false);
    setBodyOverflow("");
  }

  function pay() {
    const n = fields.name.trim();
    const phone = fields.phone.trim();
    const email = fields.email.trim();
    const city = fields.city.trim();
    if (!n || !phone || !email || !city) {
      alert("Please fill in all required fields.");
      return;
    }
    if (current.current.amtPaise === 0) {
      window.open(
        "https://wa.me/919861168291?text=Hi ORIGENNT, I want to book a free consultation call. Name: " +
          n +
          ", City: " +
          city,
        "_blank",
      );
      closeRzp();
      return;
    }
    const options = {
      // key comes from NEXT_PUBLIC_RAZORPAY_KEY_ID (decision D8)
      amount: current.current.amtPaise,
      currency: "INR",
      name: "ORIGENNT Private Limited",
      description: current.current.name,
      image: "https://origennt.com/favicon.ico",
      handler: function (response: { razorpay_payment_id: string }) {
        closeRzp();
        alert(
          "✓ Payment successful\nPayment ID: " +
            response.razorpay_payment_id +
            "\n\nWelcome to ORIGENNT!\n\nYour document checklist will be sent to " +
            email +
            " within 2 hours.\nWhatsApp us at +91 98611 68291 if you need anything.\n\nSetup begins within 24 hours.",
        );
      },
      prefill: { name: n, email, contact: phone },
      notes: {
        package: current.current.name,
        business: fields.business,
        city,
        service: "Business Registration",
        beneficiary: "ORIGENNT",
        ifsc: "UTIB000RAZP",
        upi: "rpy.payto000007426429944@icici",
      },
      theme: { color: "#CC2229" },
      modal: { ondismiss: function () {} },
    };
    openLegacyRazorpay(options);
  }

  const incls = PKG_INCL[name] || [];
  const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFields((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div
      className={`rzp-overlay${open ? " open" : ""}`}
      id="rzpOverlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRzp();
      }}
    >
      <div className="rzp-box">
        <div className="rzp-box-top">
          <button className="rzp-close-btn" id="rzpClose" onClick={closeRzp}>
            ×
          </button>
          <div className="rzp-tag">Business Registration — ORIGENNT</div>
          <div className="rzp-modal-h" id="rzpH">
            {name}
          </div>
          <div className="rzp-modal-sub">
            Fill in your details. ORIGENNT will send your document checklist within 2 hours of payment.
          </div>
        </div>
        <div className="rzp-box-body">
          <div className="rzp-modal-price" id="rzpPrice">
            <sup>₹</sup>
            {amtInt > 0 ? amtInt.toLocaleString("en-IN") : "—"}
          </div>
          <div className="rzp-modal-pdesc" id="rzpPDesc">
            {desc || "Professional fee only · Government fees charged at cost · Invoice issued instantly"}
          </div>
          <div className="rzp-incl" id="rzpInclWrap" style={{ display: incls.length ? "" : "none" }}>
            <div className="rzp-incl-title">What&apos;s included</div>
            <ul className="rzp-incl-list" id="rzpInclList">
              {incls.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div className="rzp-fields">
            <input
              className="rzp-inp"
              id="rzpName"
              type="text"
              placeholder="Your Full Name *"
              value={fields.name}
              onChange={set("name")}
            />
            <input
              className="rzp-inp"
              id="rzpPhone"
              type="tel"
              placeholder="Mobile Number *"
              value={fields.phone}
              onChange={set("phone")}
            />
            <input
              className="rzp-inp"
              id="rzpEmail"
              type="email"
              placeholder="Email Address *"
              value={fields.email}
              onChange={set("email")}
            />
            <input
              className="rzp-inp"
              id="rzpBusiness"
              type="text"
              placeholder="Business Name / Type (if decided)"
              value={fields.business}
              onChange={set("business")}
            />
            <input
              className="rzp-inp"
              id="rzpCity"
              type="text"
              placeholder="City / State *"
              value={fields.city}
              onChange={set("city")}
            />
          </div>
          <button className="rzp-submit" id="rzpBtn" onClick={pay}>
            Proceed to Secure Payment →
          </button>
          <div className="rzp-secure">
            🔒 Secured by Razorpay · ORIGENNT Private Limited · CIN: U70200OD2025PTC051453
          </div>
        </div>
      </div>
    </div>
  );
}
