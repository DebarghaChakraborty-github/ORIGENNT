"use client";

import { saveSubmission } from "@/lib/forms/save";

import { useState, type FormEvent, type MouseEvent } from "react";
import { useV2, type V2Modal } from "./V2Provider";

/*
 * #enquiryModal, #brochureModal and #successModal of web_digital_v2.html. submitEnquiry() posts with fetch
 * to Web3Forms, ignores the result and always shows the success modal (as the old page did);
 * downloadBrochure() sends nothing and just shows the success modal.
 *
 * NOTE: the old page posted with the placeholder access key "YOUR_WEB3FORMS_KEY" (so Web3Forms rejected every
 * enquiry while the visitor saw "Message Sent Successfully"). Kept as deployed; see the migration report.
 */

const WEB3FORMS = "https://api.web3forms.com/submit";
const SEND = "Send Enquiry — We Respond in 4hrs →";

export default function Modals() {
  const { open, setOpen } = useV2();
  const [btn, setBtn] = useState({ text: SEND, disabled: false });

  const backdrop = (name: V2Modal) => (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) setOpen(name, false);
  };

  async function submitEnquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBtn({ text: "Sending…", disabled: true });
    try {
      saveSubmission("web-digital-v2-enquiry", form);
      await fetch(WEB3FORMS, { method: "POST", body: new FormData(form) });
    } catch {}
    setOpen("enquiry", false);
    setOpen("success", true);
    form.reset();
    setBtn({ text: SEND, disabled: false });
  }

  function downloadBrochure(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOpen("brochure", false);
    setOpen("success", true);
  }

  return (
    <>
      {/* ══ ENQUIRY MODAL ══ */}
      <div className={`modal-overlay${open.enquiry ? " open" : ""}`} id="enquiryModal" onClick={backdrop("enquiry")}>
        <div className="modal-box">
          <div className="modal-top">
            <span className="modal-title">Start a Project</span>{" "}
            <button className="modal-close" onClick={() => setOpen("enquiry", false)}>
              ✕
            </button>
          </div>
          <div className="modal-body">
            <form id="enquiryForm" onSubmit={submitEnquiry}>
              <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_KEY" />{" "}
              <input
                type="hidden"
                name="subject"
                id="enquirySubject"
                value="New Project Enquiry — ORIGENNT Web Services"
              />
              <div className="form-field">
                <label>Your Name</label>
                <input type="text" name="name" placeholder="Full name" required />
              </div>
              <div className="form-field">
                <label>Business Name</label>
                <input type="text" name="business" placeholder="Your company / brand" />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" name="email" placeholder="you@example.com" required />
              </div>
              <div className="form-field">
                <label>WhatsApp Number</label>
                <input type="tel" name="phone" placeholder="+91 or international" />
              </div>
              <div className="form-field">
                <label>Service Interested In</label>{" "}
                <select name="service">
                  <option>Landing Page (₹15,000+)</option>
                  <option>Corporate Website (₹45,000+)</option>
                  <option>Growth Package (₹1,20,000+)</option>
                  <option>Plus Package (₹2,50,000+)</option>
                  <option>AI Automation</option>
                  <option>E-Commerce Platform</option>
                  <option>Enterprise / Custom</option>
                  <option>Maintenance Plan</option>
                </select>
              </div>
              <div className="form-field">
                <label>Tell us about your project</label>
                <textarea name="message" placeholder="Business context, goals, timeline, budget range…" />
              </div>
              <button type="submit" className="form-submit" disabled={btn.disabled}>
                {btn.text}
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* BROCHURE MODAL */}
      <div className={`modal-overlay${open.brochure ? " open" : ""}`} id="brochureModal" onClick={backdrop("brochure")}>
        <div className="modal-box">
          <div className="modal-top">
            <span className="modal-title">Download Brochure</span>{" "}
            <button className="modal-close" onClick={() => setOpen("brochure", false)}>
              ✕
            </button>
          </div>
          <div className="modal-body">
            <p style={{ fontSize: "13.5px", color: "var(--gt)", lineHeight: "1.75", marginBottom: "20px" }}>
              Enter your email to receive the ORIGENNT Digital Services brochure — complete with pricing, case studies,
              team credentials, and process documentation.
            </p>
            <form onSubmit={downloadBrochure}>
              <div className="form-field">
                <label>Your Name</label>
                <input type="text" placeholder="Full name" required />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" placeholder="you@example.com" required />
              </div>
              <div className="form-field">
                <label>Company</label>
                <input type="text" placeholder="Optional" />
              </div>
              <button type="submit" className="form-submit">
                Send Brochure to My Email →
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* SUCCESS MODAL */}
      <div className={`success-modal${open.success ? " open" : ""}`} id="successModal">
        <div className="success-box">
          <div className="success-icon">✓</div>
          <div className="success-title">Message Sent Successfully</div>
          <p className="success-sub">
            Thank you for reaching out. Our team will respond within 4 hours. Check your inbox — and WhatsApp if you
            provided a number.
          </p>
          <button className="form-submit" style={{ marginTop: "24px" }} onClick={() => setOpen("success", false)}>
            Close
          </button>
        </div>
      </div>
    </>
  );
}
