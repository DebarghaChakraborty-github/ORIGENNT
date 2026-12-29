"use client";

import Captcha, { resetCaptcha } from "@/components/forms/Captcha";
import { saveSubmission } from "@/lib/forms/save";

import { useState, type FormEvent, type MouseEvent } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";
import { fmtINR, useDigital } from "./DigitalProvider";

/*
 * The six overlays of web_digital.html (enquiry, payment, success, lead capture, map lead, brochure), in the
 * old order. Forms submit with fetch to Web3Forms exactly like the old script (same button texts, same
 * quirks); the access key comes from the server (WEB3FORMS_KEY). Razorpay per decision D8: same options and
 * handlers, key from env via openLegacyRazorpay().
 */

const WEB3FORMS = "https://api.web3forms.com/submit";
type Btn = { text: string; disabled: boolean };

function PayRows({
  pay,
}: {
  pay: { rows: { name: string; price: string }[]; gst: number; grand: number; adv: number };
}) {
  return (
    <>
      {pay.rows.map((r, i) => (
        <div className="pb-row" key={i}>
          <span className="pb-row-name">{r.name}</span>
          <span>{r.price}</span>
        </div>
      ))}
      <div className="pb-row">
        <span className="pb-row-name">GST (18%)</span>
        <span>{fmtINR(pay.gst)}</span>
      </div>
      <div className="pb-row">
        <span className="pb-total">Total Project Value</span>
        <span className="pb-total-val">{fmtINR(pay.grand)}</span>
      </div>
      <div className="pb-row" style={{ background: "rgba(204,34,41,.06)", borderTop: "2px solid var(--red)" }}>
        <span className="pb-total" style={{ color: "var(--red)" }}>
          50% Advance Due Now
        </span>
        <span className="pb-total-val">{fmtINR(pay.adv)}</span>
      </div>
    </>
  );
}

export default function Modals({ accessKey }: { accessKey: string }) {
  const {
    open,
    setOpen,
    enquiry,
    closeEnquiry,
    closePayment,
    openEnquiry,
    showSuccess,
    pay,
    payRef,
    selectedRef,
    successRef,
    mapLead,
    leadCaptured,
  } = useDigital();
  const [enqBtn, setEnqBtn] = useState<Btn>({ text: "Submit Enquiry →", disabled: false });
  const [lcBtn, setLcBtn] = useState<Btn>({ text: "Continue →", disabled: false });
  const [mlBtn, setMlBtn] = useState<Btn>({ text: "Get in Touch — We'll Respond in 4hrs →", disabled: false });

  // modal.addEventListener('click', e => { if (e.target === this) close(); })
  const backdrop = (close: () => void) => (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) close();
  };

  async function submitEnquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setEnqBtn({ text: "Sending…", disabled: true });
    try {
      saveSubmission("web-digital-enquiry", form);
      const r = await fetch(WEB3FORMS, { method: "POST", body: new FormData(form) });
      const d = (await r.json()) as { success?: boolean };
      // old behaviour: on success the button keeps "Sending…" (disabled) and the form is not reset
      if (d.success) {
        closeEnquiry();
        showSuccess();
      } else setEnqBtn({ text: "Error — try again", disabled: false });
    } catch {
      setEnqBtn({ text: "Error — try again", disabled: false });
    }
    resetCaptcha(form);
  }

  async function submitLead(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setLcBtn({ text: "Saving…", disabled: true });
    saveSubmission("web-digital-lead", form);
    try {
      await fetch(WEB3FORMS, { method: "POST", body: new FormData(form) });
    } catch {}
    form.reset();
    setLcBtn({ text: "Continue →", disabled: false });
    leadCaptured();
  }

  async function submitMapLead(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setMlBtn({ text: "Sending…", disabled: true });
    saveSubmission("web-digital-map-lead", form);
    let sent = false;
    try {
      const r = await fetch(WEB3FORMS, { method: "POST", body: new FormData(form) });
      sent = !!((await r.json()) as { success?: boolean }).success;
    } catch {}
    if (!sent) {
      setMlBtn({ text: "Error — try again", disabled: false });
      resetCaptcha(form);
      return;
    }
    setOpen("mapLead", false);
    showSuccess();
    form.reset();
    setMlBtn({ text: "Get in Touch — We'll Respond in 4hrs →", disabled: false });
  }

  async function submitAfterPay(pid: string) {
    const svc = Object.values(selectedRef.current)
      .map((s) => s.name)
      .join(", ");
    const fd = new FormData();
    fd.append("access_key", accessKey);
    fd.append("subject", "PAYMENT RECEIVED — Web Project: " + svc);
    fd.append("payment_id", pid);
    fd.append("services", svc);
    fd.append("advance_paid", fmtINR(payRef.current.adv));
    fd.append("project_total", fmtINR(payRef.current.total));
    await fetch(WEB3FORMS, { method: "POST", body: fd });
  }

  function initiateRazorpay() {
    const adv = payRef.current.adv || 0;
    const svc = Object.values(selectedRef.current)
      .map((s) => s.name)
      .join(", ");
    const opts = {
      // key: from NEXT_PUBLIC_RAZORPAY_KEY_ID (decision D8)
      amount: adv * 100,
      currency: "INR",
      name: "ORIGENNT Private Limited",
      description: "Web Project Advance — " + svc,
      image: "https://origennt.com/favicon.png",
      prefill: { name: "", email: "", contact: "" },
      notes: {
        beneficiary: "ORIGENNT",
        ifsc: "UTIB000RAZP",
        upi: "rpy.payto000007426429944@icici",
        customer_id: "2223002057252567",
      },
      theme: { color: "#CC2229" },
      handler: function (r: { razorpay_payment_id: string }) {
        closePayment();
        showSuccess(r.razorpay_payment_id);
        void submitAfterPay(r.razorpay_payment_id);
      },
      modal: {
        ondismiss: function () {
          if (confirm("Payment window closed. Continue via WhatsApp instead?")) {
            const msg = encodeURIComponent(
              `Hi ORIGENNT,\n\nWeb Project Booking\n${"─".repeat(24)}\nServices: ${svc}\nAdvance: ${fmtINR(adv)}\nPayment: Bank Transfer\n\nBeneficiary: ORIGENNT\nIFSC: UTIB000RAZP\nUPI: rpy.payto000007426429944@icici`,
            );
            window.open("https://wa.me/919861168291?text=" + msg, "_blank");
            closePayment();
          }
        },
      },
    };
    if (typeof (window as unknown as { Razorpay?: unknown }).Razorpay !== "undefined") {
      const rzp = openLegacyRazorpay(opts);
      rzp?.on("payment.failed", (r) =>
        alert("Payment failed: " + (r as { error: { description: string } }).error.description),
      );
    } else {
      closePayment();
      alert("Razorpay is loading. Please use the Enquiry form.");
      openEnquiry();
    }
  }

  function downloadBrochurePDF() {
    // Trigger print / PDF save of the brochure modal content
    window.print();
  }

  return (
    <>
      {/* ══ ENQUIRY MODAL ══ */}
      <div className={`modal-overlay${open.enquiry ? " open" : ""}`} id="enquiryModal" onClick={backdrop(closeEnquiry)}>
        <div className="modal">
          <div className="modal-top">
            <button className="modal-close" onClick={closeEnquiry}>
              ✕
            </button>
            <div className="modal-title">Project Enquiry</div>
            <div className="modal-sub">We'll respond with a realistic scope, timeline and quote within 24 hours.</div>
          </div>
          <div className="modal-body">
            <form id="enquiryForm" onSubmit={submitEnquiry}>
              <input type="hidden" name="access_key" value={accessKey} />{" "}
              <input type="hidden" name="subject" id="enqSubject" value={enquiry.subject} />{" "}
              <input type="hidden" name="services" id="enqServices" value={enquiry.services} />{" "}
              <input type="hidden" name="total" id="enqTotal" value={enquiry.total} />
              <div
                className="form-selected-services"
                id="enquirySelectedServices"
                style={enquiry.showBox === null ? undefined : { display: enquiry.showBox ? "block" : "none" }}
              >
                <div className="fss-label">Selected Services</div>
                <div id="enquiryServicesList">
                  {enquiry.list.map((t, i) => (
                    <div className="fss-item" key={i}>
                      {t}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div className="form-group">
                  <label className="form-label">
                    Name <span>*</span>
                  </label>
                  <input type="text" name="name" className="form-input" placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Email <span>*</span>
                  </label>
                  <input type="email" name="email" className="form-input" placeholder="your@email.com" required />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="tel" name="phone" className="form-input" placeholder="+91 / +44 / +1..." />
                </div>
                <div className="form-group">
                  <label className="form-label">Country</label>
                  <select name="country" className="form-input form-select">
                    <option value="">Select country</option>
                    <option>India</option>
                    <option>United Kingdom</option>
                    <option>United Arab Emirates</option>
                    <option>United States</option>
                    <option>Singapore</option>
                    <option>Australia</option>
                    <option>Canada</option>
                    <option>Germany</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Service Interest</label>
                <select name="service_type" className="form-input form-select">
                  <option value="">Select a service area</option>
                  <option>Website Design</option>
                  <option>E-Commerce Development</option>
                  <option>AI Automation</option>
                  <option>SEO / Digital Marketing</option>
                  <option>Maintenance Plan</option>
                  <option>Full-Stack Application</option>
                  <option>Multiple Services</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Budget Range</label>
                <select name="budget" className="form-input form-select">
                  <option value="">Select approximate budget</option>
                  <option>₹25K–₹50K / £250–£600 / $300–$650</option>
                  <option>₹50K–₹1L / £600–£1,200 / $650–$1,400</option>
                  <option>₹1L–₹3L / £1,200–£3,600 / $1,400–$4,000</option>
                  <option>₹3L–₹10L / £3,600–£12,000 / $4,000–$13,000</option>
                  <option>₹10L+ / £12,000+ / $13,000+</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Tell us about your project</label>
                <textarea
                  name="message"
                  className="form-textarea"
                  placeholder="Brief description of what you need, your business, and any specific requirements..."
                />
              </div>
              <Captcha />
              <button type="submit" className="form-submit-btn" disabled={enqBtn.disabled}>
                {enqBtn.text}
              </button>
              <div className="form-note">
                By submitting, you agree that ORIGENNT may contact you regarding this enquiry. No spam, ever.
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* ══ PAYMENT MODAL ══ */}
      <div className={`pay-modal-overlay${open.pay ? " open" : ""}`} id="payModal" onClick={backdrop(closePayment)}>
        <div className="pay-modal">
          <div className="pay-modal-top">
            <button className="pay-modal-close" onClick={closePayment}>
              ✕
            </button>
            <div className="pay-modal-title">{"Confirm & Pay Advance"}</div>
            <div className="pay-modal-sub">
              50% advance secures your project slot. Operations begin immediately after payment.
            </div>
          </div>
          <div className="pay-modal-body">
            <div className="pay-breakdown" id="payBreakdown">
              {pay && <PayRows pay={pay} />}
            </div>
            <div className="pay-info">
              <div className="pi-text">
                <strong>What happens next:</strong> You'll receive an automated confirmation immediately. Our project
                manager will contact you within 24 hours to schedule your strategy brief call and lock your timeline.
              </div>
            </div>
            <button className="pay-now-btn" onClick={initiateRazorpay}>
              Pay Advance via Razorpay →
            </button>
            <div className="pay-rzp-note">🔒 Secured by Razorpay · UPI · Cards · Net Banking accepted</div>
          </div>
        </div>
      </div>
      {/* ══ SUCCESS MODAL ══ */}
      <div className={`success-overlay${open.success ? " open" : ""}`} id="successModal">
        <div className="success-modal">
          <div className="sm-icon">✅</div>
          <div className="sm-title">Enquiry Confirmed.</div>
          <div className="sm-sub">
            Your project is now in our system. Expect a call from our project manager within 24 hours.
          </div>
          <div className="sm-ref">
            <div className="sm-ref-label">Your Reference Number</div>
            <div className="sm-ref-val" id="successRef">
              {successRef}
            </div>
          </div>
          <button className="sm-close" onClick={() => setOpen("success", false)}>
            Close
          </button>
        </div>
      </div>
      {/* ══ LEAD CAPTURE MICRO-MODAL ══ */}
      <div className={`lc-overlay${open.lead ? " open" : ""}`} id="leadCaptureModal">
        <div className="lc-box">
          <div className="lc-top">
            <button className="lc-close" onClick={() => setOpen("lead", false)}>
              ✕
            </button>
            <div className="lc-title">Quick intro first</div>
            <div className="lc-sub">Just your name and email — our team will follow up personally. No spam, ever.</div>
          </div>
          <div className="lc-body">
            <form id="leadCaptureForm" onSubmit={submitLead}>
              <input type="hidden" name="access_key" value={accessKey} />{" "}
              <input type="hidden" name="subject" value="🔥 New Lead — Service Clicked on ORIGENNT Web Services" />
              <div className="lc-field">
                <label className="lc-label">
                  Name <span style={{ color: "var(--red)" }}>*</span>
                </label>
                <input type="text" name="name" className="lc-input" placeholder="Full name" required />
              </div>
              <div className="lc-field">
                <label className="lc-label">
                  Email <span style={{ color: "var(--red)" }}>*</span>
                </label>
                <input type="email" name="email" className="lc-input" placeholder="your@email.com" required />
              </div>
              <div className="lc-field">
                <label className="lc-label">Phone (optional)</label>
                <input type="tel" name="phone" className="lc-input" placeholder="+91 / +44 / +1..." />
              </div>
              <Captcha />
              <button type="submit" className="lc-submit" disabled={lcBtn.disabled}>
                {lcBtn.text}
              </button>
              <div className="lc-note">Your details are only used to follow up on your enquiry.</div>
            </form>
          </div>
        </div>
      </div>
      {/* ══ MAP LEAD CAPTURE MODAL ══ */}
      <div
        className={`map-lead-overlay${open.mapLead ? " open" : ""}`}
        id="mapLeadModal"
        onClick={backdrop(() => setOpen("mapLead", false))}
      >
        <div className="map-lead-box">
          <div className="mlb-top">
            <button className="mlb-close" onClick={() => setOpen("mapLead", false)}>
              ✕
            </button>
            <div className="mlb-city-flag" id="mlbFlag">
              {mapLead.flag}
            </div>
            <div className="mlb-title" id="mlbTitle">
              {mapLead.title}
            </div>
            <div className="mlb-sub">
              Tell us where you're based — we'll match you with the right engagement model and currency.
            </div>
          </div>
          <div className="mlb-body">
            <form id="mapLeadForm" onSubmit={submitMapLead}>
              <input type="hidden" name="access_key" value={accessKey} />{" "}
              <input type="hidden" name="subject" id="mapLeadSubject" value={mapLead.subject} />{" "}
              <input type="hidden" name="location" id="mapLeadLocation" value={mapLead.location} />
              <div className="mlb-field">
                <label className="mlb-label">Your Name *</label>
                <input type="text" name="name" className="mlb-input" placeholder="Full name" required />
              </div>
              <div className="mlb-field">
                <label className="mlb-label">Email Address *</label>
                <input type="email" name="email" className="mlb-input" placeholder="your@email.com" required />
              </div>
              <div className="mlb-field">
                <label className="mlb-label">Phone / WhatsApp</label>
                <input type="tel" name="phone" className="mlb-input" placeholder="+91 / +44 / +1..." />
              </div>
              <div className="mlb-field">
                <label className="mlb-label">What do you need?</label>
                <select name="service" className="mlb-input" style={{ borderRadius: "0", WebkitAppearance: "none" }}>
                  <option value="">Select service</option>
                  <option>Website Design</option>
                  <option>E-Commerce Store</option>
                  <option>AI Automation</option>
                  <option>Full-Stack Application</option>
                  <option>SEO / Marketing</option>
                  <option>Not sure — need advice</option>
                </select>
              </div>
              <Captcha />
              <button type="submit" className="mlb-submit" disabled={mlBtn.disabled}>
                {mlBtn.text}
              </button>
              <div className="lc-note" style={{ marginTop: "7px" }}>
                No spam. ORIGENNT only contacts you about your project.
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* ══ BROCHURE MODAL (PDF Preview) ══ */}
      <div
        className={`brochure-overlay${open.brochure ? " open" : ""}`}
        id="brochureModal"
        onClick={backdrop(() => setOpen("brochure", false))}
      >
        <div className="brochure-modal">
          <div className="bm-header">
            <div>
              <div className="bm-title">ORIGENNT Web Services Brochure</div>
              <div className="bm-sub">Service catalogue · Pricing guide · Case studies · Process overview</div>
            </div>
            <button className="bm-close" onClick={() => setOpen("brochure", false)}>
              ✕
            </button>
          </div>
          <div className="bm-body">
            <div className="bm-page">
              <div className="bm-page-num">Page 1 / 12</div>
              <div className="bm-page-title">{"ORIGENNT — Web & Digital Services"}</div>
              <div className="bm-page-body">
                Strategy-led web design, e-commerce development, and AI automation for MSMEs and international
                businesses. Every engagement begins with understanding your business strategy — not picking a template.
                Serving clients across India, United Kingdom, United Arab Emirates, United States, Singapore and
                Australia.
                <br />
                <br />
                <strong>CIN: U70200OD2025PTC051453 · origennt@gmail.com</strong>
              </div>
            </div>
            <div className="bm-page">
              <div className="bm-page-num">Page 2 / 12</div>
              <div className="bm-page-title">Website Packages — Pricing</div>
              <div className="bm-price-table">
                <div className="bm-pr-row">
                  <span className="bm-pr-name">Landing Page (WordPress)</span>
                  <span className="bm-pr-price">₹26,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">5-Page Business Site (WordPress)</span>
                  <span className="bm-pr-price">₹45,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">10-Page Corporate Site (WordPress)</span>
                  <span className="bm-pr-price">₹65,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">5-Page Performance Site (Next.js)</span>
                  <span className="bm-pr-price">₹58,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">Corporate Site (Next.js)</span>
                  <span className="bm-pr-price">₹1,05,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">Full-Stack Web Application</span>
                  <span className="bm-pr-price">₹2,20,000</span>
                </div>
                <div className="bm-pr-row" style={{ background: "var(--black)", color: "var(--white)" }}>
                  <span className="bm-pr-name">All prices ex-GST (18%)</span>
                  <span className="bm-pr-price" style={{ color: "var(--gold)" }}>
                    + 60 days support
                  </span>
                </div>
              </div>
            </div>
            <div className="bm-page">
              <div className="bm-page-num">Page 3 / 12</div>
              <div className="bm-page-title">E-Commerce Packages</div>
              <div className="bm-price-table">
                <div className="bm-pr-row">
                  <span className="bm-pr-name">WooCommerce Store (100 products)</span>
                  <span className="bm-pr-price">₹55,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">WooCommerce Store (500+ products)</span>
                  <span className="bm-pr-price">₹85,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">Shopify Custom Theme</span>
                  <span className="bm-pr-price">₹70,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">Custom E-Commerce Platform</span>
                  <span className="bm-pr-price">₹3,80,000</span>
                </div>
                <div className="bm-pr-row">
                  <span className="bm-pr-name">Multi-Vendor Marketplace</span>
                  <span className="bm-pr-price">₹12,50,000</span>
                </div>
              </div>
            </div>
            <div className="bm-page">
              <div className="bm-page-num">Page 4 / 12</div>
              <div className="bm-page-title">Our Guarantee</div>
              <div className="bm-page-body">
                <strong>On-time or refund:</strong> If ORIGENNT misses an agreed milestone without valid reason, we
                issue a pro-rated refund.
                <br />
                <br /> <strong>100% code ownership:</strong> All source code, assets, and documentation transferred to
                you on final payment.
                <br />
                <br /> <strong>60-day support:</strong> Free post-launch support covering bugs, content edits, and
                performance monitoring.
                <br />
                <br /> <strong>No hidden charges:</strong> The quote you sign is the invoice you receive. No surprises.{" "}
              </div>
            </div>
            <button className="bm-dl-btn" onClick={downloadBrochurePDF}>
              ⬇ Download Full Brochure as PDF
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
