"use client";

import { useRef } from "react";

/** CTA "Request Discovery Call" fields (old submitDiscovery(): validates, then opens WhatsApp). */
export default function DiscoveryForm() {
  const root = useRef<HTMLDivElement>(null);

  function submitDiscovery() {
    const v = (id: string) => root.current!.querySelector<HTMLInputElement | HTMLSelectElement>("#" + id)!.value;
    const name = v("ctaName").trim();
    const company = v("ctaCompany").trim();
    const email = v("ctaEmail").trim();
    const phone = v("ctaPhone").trim();
    if (!name || !company || !email || !phone) {
      alert("Please fill in your name, company, email and phone.");
      return;
    }
    const practice = v("ctaPractice");
    const revenue = v("ctaRevenue");
    const msg = encodeURIComponent(
      "Hi ORIGENNT,\n\nManagement Consulting — Discovery Call Request\n\nName: " +
        name +
        "\nCompany: " +
        company +
        "\nEmail: " +
        email +
        "\nPhone: " +
        phone +
        "\nPractice Interest: " +
        practice +
        "\nAnnual Revenue: " +
        revenue +
        " Cr",
    );
    window.open("https://wa.me/919861168291?text=" + msg, "_blank");
  }

  return (
    <div className="cta-right" ref={root}>
      <div className="cta-form-row">
        <input type="text" className="cta-input" id="ctaName" placeholder="Your Name *" />{" "}
        <input type="text" className="cta-input" id="ctaCompany" placeholder="Company Name *" />
      </div>
      <div className="cta-form-row">
        <input type="email" className="cta-input" id="ctaEmail" placeholder="Email Address *" />{" "}
        <input type="tel" className="cta-input" id="ctaPhone" placeholder="Phone Number *" />
      </div>
      <select className="cta-input cta-select" id="ctaPractice">
        <option value="">Which Practice Are You Interested In?</option>
        <option>Business Strategy Advisory</option>
        <option>{"Organisation Design & Restructuring"}</option>
        <option>{"Business Transformation & Change Management"}</option>
        <option>{"Leadership Advisory & Founder Coaching"}</option>
        <option>Not Sure — Wants Assessment</option>
      </select>{" "}
      <input type="text" className="cta-input" id="ctaRevenue" placeholder="Approximate Annual Revenue (₹ Cr)" />{" "}
      <button className="cta-submit" onClick={submitDiscovery}>
        Request Discovery Call — 48hr Response →
      </button>
      <div className="cta-note">No spam. No sales sequence. One call. We&apos;ll suggest next steps honestly.</div>
    </div>
  );
}
