"use client";

import { saveSubmission } from "@/lib/forms/save";

import { useState, type FormEvent } from "react";

type Status = { kind: "" | "error" | "success"; text: string };

/**
 * "Send an enquiry" form (old inline script, form part). noValidate + reportValidity(), then: key configured?
 * hCaptcha token present? consent ticked? → fetch() to Web3Forms with Accept: application/json, inline status
 * line, reset (+ hcaptcha.reset()) on success. The Web3Forms key comes from the server (web3formsKey()).
 */
export default function EnquiryContactForm({ accessKey }: { accessKey: string }) {
  const [status, setStatus] = useState<Status>({ kind: "", text: "" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: "", text: "" });
    if (!form.reportValidity()) return;
    const key = form.querySelector<HTMLInputElement>('[name="access_key"]')?.value;
    if (!key || key === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus({
        kind: "error",
        text: "The enquiry form is not configured yet. Please email admin@origennt.com directly.",
      });
      return;
    }
    const captcha = form.querySelector<HTMLInputElement | HTMLTextAreaElement>('[name="h-captcha-response"]');
    if (!captcha || !captcha.value) {
      setStatus({ kind: "error", text: "Please complete the CAPTCHA verification." });
      return;
    }
    if (!form.querySelector<HTMLInputElement>("#contactConsent")?.checked) {
      setStatus({ kind: "error", text: "Please confirm the privacy consent before submitting." });
      return;
    }
    setBusy(true);
    try {
      saveSubmission("enquiry", form);
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok || result.success !== true)
        throw new Error(result.message || "Submission could not be confirmed.");
      form.reset();
      (window as unknown as { hcaptcha?: { reset: () => void } }).hcaptcha?.reset();
      setStatus({ kind: "success", text: "Your enquiry has been submitted. Thank you for contacting ORIGENNT." });
    } catch {
      setStatus({
        kind: "error",
        text: "We could not confirm submission. Please try again or email admin@origennt.com.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      action="https://api.web3forms.com/submit"
      id="origenntContactForm"
      method="POST"
      noValidate
      onSubmit={onSubmit}
    >
      <input name="access_key" type="hidden" value={accessKey} />{" "}
      <input name="subject" type="hidden" value="New Send an Enquiry Submission — ORIGENNT" />{" "}
      <input name="from_name" type="hidden" value="ORIGENNT Website — Send an Enquiry" />{" "}
      <input name="redirect" type="hidden" value="" />{" "}
      <input autoComplete="off" name="botcheck" style={{ display: "none" }} tabIndex={-1} type="checkbox" />
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contactName">Full name *</label>
          <input
            autoComplete="name"
            id="contactName"
            maxLength={120}
            name="name"
            placeholder="Your name"
            required
            type="text"
          />
        </div>
        <div className="field">
          <label htmlFor="contactEmail">Business email *</label>
          <input
            autoComplete="email"
            id="contactEmail"
            maxLength={180}
            name="email"
            placeholder="name@organisation.com"
            required
            type="email"
          />
        </div>
        <div className="field">
          <label htmlFor="contactRegion">Country / region *</label>
          <select autoComplete="country-name" id="contactRegion" name="country_region" required defaultValue="">
            <option disabled value="">
              Select your country or region
            </option>
            <option>United Arab Emirates (UAE)</option>
            <option>Saudi Arabia</option>
            <option>Qatar</option>
            <option>Kuwait</option>
            <option>Bahrain</option>
            <option>Oman</option>
            <option>Other GCC country</option>
            <option>India</option>
            <option>Other international market</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="contactPhone">Phone / WhatsApp</label>
          <input
            autoComplete="tel"
            id="contactPhone"
            maxLength={30}
            name="phone"
            placeholder="Include country code, e.g. +971 or +91"
            type="tel"
          />
        </div>
        <div className="field">
          <label htmlFor="contactOrg">Organisation</label>
          <input
            autoComplete="organization"
            id="contactOrg"
            maxLength={180}
            name="organisation"
            placeholder="Company or institution"
          />
        </div>
        <div className="field">
          <label htmlFor="contactRole">Your role</label>
          <input id="contactRole" maxLength={120} name="role" placeholder="Founder, director, manager…" />
        </div>
        <div className="field full">
          <label htmlFor="contactType">Select an engagement *</label>
          <select id="contactType" name="engagement_area" required defaultValue="">
            <option disabled value="">
              Select the closest engagement area
            </option>
            <option>{"Strategy & Transformation"}</option>
            <option>{"Organisation & Leadership"}</option>
            <option>{"Operations & Performance"}</option>
            <option>{"Growth & Commercial"}</option>
            <option>{"Digital, AI & Intelligence"}</option>
            <option>{"Risk, Governance & Compliance"}</option>
            <option>ORISSON — Implementation</option>
            <option>{"HR, Recruitment & Workforce"}</option>
            <option>Institutional or Strategic Partnership</option>
            <option>Not sure yet — help me identify the right pathway</option>
            <option>Other enquiry</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="contactStage">Current stage</label>
          <select id="contactStage" name="business_stage" defaultValue="">
            <option value="">Select if relevant</option>
            <option>Idea / early-stage</option>
            <option>Startup / incubation</option>
            <option>Operating business</option>
            <option>Scaling / expansion</option>
            <option>Transformation / restructuring</option>
            <option>Institution / public body</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="contactTimeline">Expected timeline</label>
          <select id="contactTimeline" name="expected_timeline" defaultValue="">
            <option value="">Select if known</option>
            <option>Immediate — within 2 weeks</option>
            <option>Within 1 month</option>
            <option>Within 1–3 months</option>
            <option>3+ months</option>
            <option>Exploratory / not decided</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="contactMessage">Describe your requirement *</label>
          <textarea
            id="contactMessage"
            maxLength={5000}
            minLength={15}
            name="message"
            placeholder="What are you trying to achieve? What is the current challenge, and what support would be useful?"
            required
          />
        </div>
      </div>
      <div className="captcha-wrap">
        <div className="h-captcha" data-captcha="true" data-theme="light"></div>
      </div>
      <label className="consent-row">
        <input id="contactConsent" required type="checkbox" />
        <span>
          I agree that ORIGENNT may use these details to respond to this enquiry. Please read our{" "}
          <a href="https://origennt.com/privacy-policy/" rel="noopener" target="_blank">
            Privacy Policy
          </a>
          . *
        </span>
      </label>
      <div className="contact-submit">
        <button
          className="primary-button"
          id="contactSubmit"
          type="submit"
          disabled={busy}
          aria-busy={busy ? "true" : undefined}
        >
          {busy ? (
            "Submitting…"
          ) : (
            <>
              Submit enquiry <span aria-hidden="true">↗</span>
            </>
          )}
        </button>
        <div
          aria-live="polite"
          className={`form-status${status.kind ? " " + status.kind : ""}`}
          id="contactStatus"
          role="status"
        >
          {status.text}
        </div>
      </div>
      <p className="contact-footnote">
        Please do not include passwords, payment card details or sensitive personal information. Submitting an enquiry
        does not create a service agreement or guarantee engagement.
      </p>
    </form>
  );
}
