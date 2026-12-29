"use client";

import Captcha, { resetCaptcha } from "@/components/forms/Captcha";
import { saveSubmission } from "@/lib/forms/save";

import Link from "next/link";
import { useState, type FormEvent } from "react";

/**
 * Web3Forms contact form, submitted with fetch like the old page: button text while sending, form hidden and
 * #formSuccess shown on success, alert() on failure. The access key comes from WEB3FORMS_KEY (server prop).
 */
export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    try {
      saveSubmission("contact", form);
      const response = await fetch(form.action, { method: "POST", body: new FormData(form) });
      if (response.ok) {
        setSent(true);
      } else {
        alert("Network pipeline transmission exception. Utilize direct email channel.");
        resetCaptcha(form);
        setSending(false);
      }
    } catch {
      alert("Connection protocol error.");
      resetCaptcha(form);
      setSending(false);
    }
  }

  return (
    <>
      <form
        id="contactForm"
        action="https://api.web3forms.com/submit"
        method="POST"
        onSubmit={onSubmit}
        style={sent ? { display: "none" } : undefined}
      >
        <input type="hidden" name="access_key" value={accessKey} />{" "}
        <input type="hidden" name="subject" value="New Enterprise Inquiry — ORIGENNT" />{" "}
        <input type="checkbox" name="botcheck" style={{ display: "none" }} />
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="fname">
              First Name *
            </label>{" "}
            <input className="form-input" id="fname" name="first_name" type="text" placeholder="Rahul" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="lname">
              Last Name
            </label>{" "}
            <input className="form-input" id="lname" name="last_name" type="text" placeholder="Sharma" />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address *
            </label>{" "}
            <input
              className="form-input"
              id="email"
              name="email"
              type="email"
              placeholder="rahul@company.com"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="phone">
              Phone Number
            </label>{" "}
            <input className="form-input" id="phone" name="phone" type="tel" placeholder="+91 98765 43210" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="scale">
            Engagement Scale
          </label>{" "}
          <select className="form-select" id="scale" name="engagement_scale" defaultValue="">
            <option value="" disabled>
              Select execution scale…
            </option>
            <option>Individual Partnership</option>
            <option>Startup Infrastructure (up to 50 employees)</option>
            <option>Mid-Market SME (50–500 employees)</option>
            <option>Large Enterprise Framework (500+ employees)</option>
            <option>Institutional Mandate</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="message">
            Your Message *
          </label>{" "}
          <textarea
            className="form-textarea"
            id="message"
            name="message"
            placeholder="Describe your corporate requirement or consultation goals..."
            required
          />
        </div>
        <Captcha />
        <button className="btn-submit" type="submit" id="submitBtn" disabled={sending}>
          {sending ? "Transmitting Strategy Brief..." : "Submit Briefing"}
        </button>
        <p className="form-privacy">
          By submitting, you authorize processing under our standard <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </form>
      <div className="form-success" id="formSuccess" style={sent ? { display: "block" } : undefined}>
        <div className="tick">✦</div>
        <h3>Briefing Strategy Registered</h3>
        <p>
          Thank you for reaching out. A corporate representative is reviewing your telemetry parameters and will match
          you shortly.
        </p>
        <br /> <a href="/">Return to Dashboard Portal →</a>
      </div>
    </>
  );
}
