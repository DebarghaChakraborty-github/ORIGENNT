"use client";

import { saveSubmission } from "@/lib/forms/save";

import { useState, type FormEvent } from "react";

type Status = { kind: "" | "error" | "success"; text: string };

/*
 * The old contact_us.html enquiry form: Web3Forms via fetch (JSON), hCaptcha rendered by the Web3Forms
 * client script (loaded in page.tsx), privacy consent, inline status line. Same checks, same order,
 * same messages as the old inline submit handler. The access key comes from the server (WEB3FORMS_KEY)
 * instead of being hard-coded; an empty key shows the old "not configured" message.
 */
export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [status, setStatus] = useState<Status>({ kind: "", text: "" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: "", text: "" });
    if (!form.reportValidity()) return;
    const key = (form.querySelector('[name="access_key"]') as HTMLInputElement | null)?.value;
    if (!key || key === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus({
        kind: "error",
        text: "The enquiry form is not configured yet. Please email admin@origennt.com directly.",
      });
      return;
    }
    const captcha = form.querySelector('[name="h-captcha-response"]') as HTMLTextAreaElement | HTMLInputElement | null;
    if (!captcha || !captcha.value) {
      setStatus({ kind: "error", text: "Please complete the CAPTCHA verification." });
      return;
    }
    if (!(form.querySelector("#contactConsent") as HTMLInputElement | null)?.checked) {
      setStatus({ kind: "error", text: "Please confirm the privacy consent before submitting." });
      return;
    }
    setBusy(true);
    try {
      saveSubmission("contact-us", form);
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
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
      id="origenntContactForm"
      action="https://api.web3forms.com/submit"
      method="POST"
      noValidate
      onSubmit={onSubmit}
    >
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value="New Contact Enquiry — ORIGENNT" />
      <input type="hidden" name="from_name" value="ORIGENNT Website Contact" />
      <input type="hidden" name="redirect" value="" />
      <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contactName">Full name *</label>
          <input id="contactName" name="name" autoComplete="name" required maxLength={120} placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="contactEmail">Business email *</label>
          <input
            id="contactEmail"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={180}
            placeholder="name@organisation.com"
          />
        </div>
        <div className="field">
          <label htmlFor="contactRegion">Country / region *</label>
          <select id="contactRegion" name="country_region" autoComplete="country-name" required defaultValue="">
            <option value="" disabled>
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
          <label htmlFor="contactPhone">Phone / WhatsApp number</label>
          <input
            id="contactPhone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            placeholder="Include country code, e.g. +971 or +91"
          />
        </div>
        <div className="field">
          <label htmlFor="contactOrg">Organisation</label>
          <input
            id="contactOrg"
            name="organisation"
            autoComplete="organization"
            maxLength={180}
            placeholder="Company or institution"
          />
        </div>
        <div className="field full">
          <label htmlFor="contactType">What is your enquiry about? *</label>
          <select id="contactType" name="enquiry_type" required defaultValue="">
            <option value="" disabled>
              Select an enquiry pathway
            </option>
            <option>{"Management consulting & business implementation"}</option>
            <option>{"Operations, process & transformation"}</option>
            <option>{"HR, recruitment & workforce"}</option>
            <option>{"Technology, analytics & automation"}</option>
            <option>Institutional or strategic partnership</option>
            <option>Regional or channel partnership</option>
            <option>Careers or internship</option>
            <option>Other business enquiry</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="contactMessage">Tell us about your requirement *</label>
          <textarea
            id="contactMessage"
            name="message"
            required
            minLength={15}
            maxLength={5000}
            placeholder="Your objective, current challenge, expected support and relevant context"
          />
        </div>
      </div>
      <div className="captcha-wrap">
        <div className="h-captcha" data-captcha="true" data-theme="light"></div>
      </div>
      <label className="consent-row">
        <input type="checkbox" id="contactConsent" required />
        <span>
          I agree that ORIGENNT may use these details to respond to this enquiry. Please read our{" "}
          <a href="https://origennt.com/privacy-policy/" target="_blank" rel="noopener">
            Privacy Policy
          </a>
          . *
        </span>
      </label>
      <div className="contact-submit">
        <button
          className="primary-button"
          type="submit"
          id="contactSubmit"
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
          id="contactStatus"
          className={status.kind ? `form-status ${status.kind}` : "form-status"}
          role="status"
          aria-live="polite"
        >
          {status.text}
        </div>
      </div>
      <p className="contact-footnote">
        Please do not include passwords, payment card details, or sensitive personal information in this form.
      </p>
    </form>
  );
}
