"use client";

import { saveSubmission } from "@/lib/forms/save";

import { useEffect, useRef, useState, type FormEvent } from "react";

const VENTURE = "Venture / Joint Development Discussion";
const SUBMIT_LABEL = "Submit partnership application ↗";

type Status = { success: boolean; error: boolean; text: string };

/**
 * Partner application form (old inline scripts #10 and #13).
 * - Pathway "Venture / Joint Development Discussion" shows the venture fields and makes two of them required;
 *   any [data-pathway] link on the page preselects the pathway.
 * - Capture-phase check (old script #13): without an hCaptcha token it shows the security-check message,
 *   scrolls to the widget and re-enables the button. Like the old page it does NOT stop the submission: the
 *   AJAX handler below still runs afterwards (old bug, kept — see the report).
 * - Submit (old script #10): native validity, botcheck / 1.2 s minimum-time friction, fetch() to Web3Forms
 *   with Accept: application/json, inline status messages, reset on success.
 * The Web3Forms key comes from the server (web3formsKey()) instead of being hard-coded.
 */
export default function PartnerApplicationForm({ accessKey }: { accessKey: string }) {
  const captchaRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);
  const [pathway, setPathway] = useState("");
  const [status, setStatus] = useState<Status>({ success: false, error: false, text: "" });
  const [submit, setSubmit] = useState({ disabled: false, label: SUBMIT_LABEL });
  const venture = pathway === VENTURE;

  useEffect(() => {
    startedAt.current = Date.now();
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("[data-pathway]");
      if (link) setPathway(link.getAttribute("data-pathway") ?? "");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function onSubmitCapture(e: FormEvent<HTMLFormElement>) {
    const token = e.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      'textarea[name="h-captcha-response"],input[name="h-captcha-response"]',
    );
    if (token && token.value) return;
    e.preventDefault();
    setStatus({
      success: false,
      error: true,
      text: "Please complete the security check before submitting your application.",
    });
    const widget = captchaRef.current;
    if (widget) {
      widget.scrollIntoView({ behavior: "smooth", block: "center" });
      widget.setAttribute("tabindex", "-1");
      widget.focus({ preventScroll: true });
    }
    setSubmit((s) => ({ ...s, disabled: false }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const botcheck = form.querySelector<HTMLInputElement>('[name="botcheck"]');
    // Lightweight friction only; the service-side spam controls remain authoritative.
    if ((botcheck && botcheck.checked) || Date.now() - startedAt.current < 1200) {
      setStatus({ success: false, error: true, text: "Please review the form and try submitting again." });
      return;
    }
    const originalLabel = submit.label;
    setSubmit({ disabled: true, label: "Submitting…" });
    setStatus({ success: false, error: false, text: "Sending your partnership enquiry securely…" });
    try {
      saveSubmission("partner-program", form);
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      let result: { success?: boolean; message?: string } = {};
      try {
        result = await response.json();
      } catch {}
      if (!response.ok || result.success !== true)
        throw new Error(result.message || "The submission service did not confirm receipt.");
      setStatus({
        success: true,
        error: false,
        text: "Thank you. Your partnership application has been submitted successfully. Our team will review the details and contact you if there is a potential fit.",
      });
      form.reset();
      setPathway("");
      setSubmit({ disabled: true, label: "Application submitted" });
    } catch {
      setStatus({
        success: false,
        error: true,
        text: "We could not confirm submission. Please check your connection and try again, or email admin@origennt.com.",
      });
      setSubmit({ disabled: false, label: originalLabel });
    }
  }

  return (
    <form
      id="partnerApplication"
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmitCapture={onSubmitCapture}
      onSubmit={onSubmit}
    >
      <input type="hidden" name="access_key" value={accessKey} />{" "}
      <input type="hidden" name="subject" value="New B2B Partner Programme Application — ORIGENNT" />{" "}
      <input type="hidden" name="from_name" value="ORIGENNT Partner Programme" />{" "}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />
      <div className="form-grid">
        <div className="form-section-title">01 — Partnership interest</div>
        <div className="field full">
          <label htmlFor="pathway">Preferred partnership pathway *</label>
          <select
            id="pathway"
            name="Partnership pathway"
            required
            value={pathway}
            onChange={(e) => setPathway(e.target.value)}
          >
            <option value="">Select a pathway</option>
            <option>Business Referral Partner</option>
            <option>{"Professional & Delivery Partner"}</option>
            <option>{"Institutional & Ecosystem Partner"}</option>
            <option>{"Technology, Research & Implementation Partner"}</option>
            <option>{"Channel & Regional Partner"}</option>
            <option>Venture / Joint Development Discussion</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="objectives">Primary collaboration objectives *</label>
          <textarea
            id="objectives"
            name="Collaboration objectives"
            required
            minLength={20}
            placeholder="What would you like to explore together, and what would mutual success look like?"
          />
        </div>
        <div className="form-section-title">02 — Organisation profile</div>
        <div className="field">
          <label htmlFor="company">Registered organisation name *</label>
          <input
            id="company"
            name="Organisation name"
            required
            autoComplete="organization"
            maxLength={160}
            placeholder="Legal entity name"
          />
        </div>
        <div className="field">
          <label htmlFor="companyType">Organisation type *</label>
          <select id="companyType" name="Organisation type" required>
            <option value="">Select type</option>
            <option>Private Limited Company</option>
            <option>Public Limited Company</option>
            <option>LLP</option>
            <option>Partnership Firm</option>
            <option>Sole Proprietorship</option>
            <option>Trust / Society / Association</option>
            <option>Educational Institution</option>
            <option>Incubator / Accelerator</option>
            <option>Other corporate entity</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="website">Official website</label>
          <input id="website" name="Official website" type="url" placeholder="https://company.com" />
        </div>
        <div className="field">
          <label htmlFor="location">Headquarters / location *</label>
          <input
            id="location"
            name="Headquarters / location"
            required
            maxLength={160}
            placeholder="City, state, country"
          />
        </div>
        <div className="field full">
          <label htmlFor="industry">Industry and principal business activities *</label>
          <textarea
            id="industry"
            name="Industry and business activities"
            required
            minLength={10}
            placeholder="Industry, services, markets served and core capabilities"
          />
        </div>
        <div className="form-section-title">03 — Authorised representative</div>
        <div className="field">
          <label htmlFor="representative">Full name *</label>
          <input id="representative" name="Authorised representative" required autoComplete="name" maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="designation">Designation *</label>
          <input
            id="designation"
            name="Designation"
            required
            maxLength={120}
            placeholder="Director, Founder, Business Head..."
          />
        </div>
        <div className="field">
          <label htmlFor="email">Business email *</label>
          <input
            id="email"
            name="Business email"
            type="email"
            required
            autoComplete="email"
            maxLength={180}
            placeholder="name@company.com"
          />
        </div>
        <div className="field">
          <label htmlFor="phone">Business phone *</label>
          <input
            id="phone"
            name="Business phone"
            type="tel"
            required
            autoComplete="tel"
            pattern={"[+()0-9 .-]{7,25}"}
            maxLength={25}
            placeholder="+91 ..."
          />
        </div>
        <div className="form-section-title">04 — Collaboration fit</div>
        <div className="field full">
          <label htmlFor="capabilities">Capabilities and relevant experience *</label>
          <textarea
            id="capabilities"
            name="Capabilities and experience"
            required
            minLength={20}
            placeholder="Describe your services, expertise, credentials and relevant experience"
          />
        </div>
        <div className="field full">
          <label htmlFor="contribution">Proposed contribution to the partnership *</label>
          <textarea
            id="contribution"
            name="Proposed contribution"
            required
            minLength={20}
            placeholder="What capabilities, market access, resources or institutional connections could your organisation contribute?"
          />
        </div>
        <div className="field">
          <label htmlFor="reach">Geographical reach *</label>
          <select id="reach" name="Geographical reach" required>
            <option value="">Select reach</option>
            <option>Local / Regional</option>
            <option>Pan-India</option>
            <option>International</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="credentials">Credentials / profile link</label>
          <input
            id="credentials"
            name="Credentials or profile link"
            type="url"
            placeholder="Company profile or credential URL"
          />
        </div>
        <div id="ventureFields" className="field full" hidden={!venture}>
          <div className="form-section-title">05 — Venture collaboration details</div>
          <div className="field">
            <label htmlFor="ventureType">Nature of proposed venture *</label>
            <select id="ventureType" name="Venture collaboration type" required={venture}>
              <option value="">Select interest</option>
              <option>Joint service-line development</option>
              <option>Market-entry initiative</option>
              <option>Joint implementation offering</option>
              <option>Joint venture discussion</option>
              <option>Potential capital participation</option>
              <option>Other strategic initiative</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="ventureDetails">Business case / proposed contribution *</label>
            <textarea
              id="ventureDetails"
              name="Venture business case"
              required={venture}
              placeholder="Outline the opportunity, resources, contribution or strategic rationale"
            />
          </div>
          <div className="field">
            <label htmlFor="capitalInterest">Capital participation interest</label>
            <select id="capitalInterest" name="Capital participation interest">
              <option>Not applicable</option>
              <option>Strategic resources / in-kind</option>
              <option>Potential capital participation</option>
              <option>Joint venture discussion</option>
            </select>
          </div>
        </div>
        <div className="form-section-title">06 — Confirmation</div>
        <div className="field full">
          <label htmlFor="credentialsText">Additional information (optional)</label>
          <textarea
            id="credentialsText"
            name="Additional information"
            placeholder="Any other relevant details (do not include confidential client information)"
          />
        </div>
        <div className="field full">
          <label className="consent">
            <input type="checkbox" name="Privacy consent" value="Accepted" required />
            <span>
              I confirm that I am authorised to submit this enquiry on behalf of the organisation and consent to
              ORIGENNT using these details to evaluate and respond to this partnership enquiry. I have read the{" "}
              <a href="https://origennt.com/privacy-policy/" target="_blank" rel="noopener noreferrer">
                privacy notice
              </a>
              .
            </span>
          </label>
        </div>
        <div ref={captchaRef} className="field full captcha-field">
          <div className="captcha-heading">Spam protection</div>
          <div className="h-captcha" data-captcha="true" data-theme="light" data-size="normal"></div>
          <p className="captcha-help">Complete the security check before submitting your application.</p>
        </div>
        <div className="field full">
          <button className="primary-button" type="submit" id="partnerSubmit" disabled={submit.disabled}>
            {submit.label}
          </button>
          <p className="fineprint">
            Submitting an application does not create a partnership or guarantee leads, contracts, revenue, funding,
            equity or exclusivity. Commercial terms are discussed individually.
          </p>
          <div
            className={`form-status${status.success ? " is-success" : ""}${status.error ? " is-error" : ""}`}
            id="formStatus"
            role="status"
            aria-live="polite"
          >
            {status.text}
          </div>
        </div>
      </div>
    </form>
  );
}
