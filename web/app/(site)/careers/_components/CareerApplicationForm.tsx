"use client";

import Captcha, { resetCaptcha } from "@/components/forms/Captcha";
import { saveSubmission } from "@/lib/forms/save";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

/*
 * The career application form of the old careers.html. Two old inline scripts both handled it:
 *  - #orx-careers-form-script: [data-pathway] links preset the pathway select; fetch submit with
 *    is-pending / is-success / is-error classes and its own messages.
 *  - #career-operational-upgrade-script: [data-select-pathway] buttons preset the select, scroll to the
 *    form and show pathway guidance; select change → guidance; fetch submit with data-state, its own
 *    messages, dataLayer / gtag events.
 * In the old page both submit listeners ran and the form was POSTed twice (race between the two
 * fetches). Here it is POSTed once and both handlers' effects are applied in the order "upgrade script
 * settles first, form script last" — one of the two outcomes the old race produced.
 */

const ENDPOINT = "https://api.web3forms.com/submit";

const GUIDANCE: Record<string, string> = {
  "Paid Internship (Launchpad)":
    "Paid internships are managed through Launchpad. Please use the Launchpad link to apply: https://launchpad.origennt.com/",
  "Affiliate / Referral Partner": "Affiliate applicants can review the dedicated partner pathway at /affiliates.html.",
  "Referral Partner": "Referral arrangements depend on written partner terms.",
};

type Status = { className: string; state?: string; text: string };

type Analytics = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function pushEvent(event: string) {
  const w = window as Analytics;
  if (w.dataLayer && Array.isArray(w.dataLayer)) w.dataLayer.push({ event, form_name: "ORIGENNT Careers" });
}

export default function CareerApplicationForm({
  accessKey,
  children,
  after,
}: {
  accessKey: string;
  /** The static part of the form: overline, heading, intro and the field grid. */
  children: ReactNode;
  /** Static markup after the status line (footnote, replyto input). */
  after: ReactNode;
}) {
  const statusRef = useRef<HTMLDivElement>(null);
  const [guidance, setGuidance] = useState("");
  const [status, setStatus] = useState<Status>({ className: "career-form-status", text: "" });
  const [sending, setSending] = useState(false);

  // [data-pathway] links (outside the form) and [data-select-pathway] buttons.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const select = document.getElementById("career-pathway") as HTMLSelectElement | null;
      const link = target?.closest?.("[data-pathway]");
      if (link && select) select.value = link.getAttribute("data-pathway") ?? "";
      const btn = target?.closest?.("[data-select-pathway]");
      if (!btn || !select) return;
      const value = btn.getAttribute("data-select-pathway") ?? "";
      const option = Array.from(select.options).find((o) => o.value === value || o.textContent?.trim() === value);
      if (option) select.value = option.value;
      document.getElementById("career-application")?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      setGuidance(GUIDANCE[value] || "");
      select.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSending(true);
    setStatus({
      className: "career-form-status is-visible is-pending",
      state: "",
      text: "Sending your application securely…",
    });

    let formOk = false; // first old script: response.ok && result.success (JSON required)
    let upgradeOk = false; // second old script: response.ok && data.success !== false
    try {
      saveSubmission("careers", form);
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      let data: { success?: boolean } | null = null;
      try {
        data = await response.json();
      } catch {}
      formOk = response.ok && !!data?.success;
      upgradeOk = response.ok && (data ?? {}).success !== false;
    } catch {}

    if (upgradeOk) {
      pushEvent("career_application_submitted");
      const w = window as Analytics;
      if (typeof w.gtag === "function")
        w.gtag("event", "career_application_submitted", {
          event_category: "careers",
          event_label: "ORIGENNT Careers",
        });
    } else {
      pushEvent("career_application_error");
    }
    const state = upgradeOk ? "success" : "error";
    if (upgradeOk) form.reset();

    if (formOk) {
      setStatus({
        className: "career-form-status is-visible is-success",
        state,
        text: "Application submitted successfully. Thank you. Your details have been sent for review. If your profile matches a current requirement, the team may contact you.",
      });
      form.reset();
      statusRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      setStatus({
        className: "career-form-status is-visible is-error",
        state,
        text: "We could not confirm submission. Please try again, or email careers@origennt.com with your application details. If you already submitted once, check before resubmitting.",
      });
    }
    resetCaptcha(form);
    setSending(false);
  }

  return (
    <form
      action={ENDPOINT}
      className="form-card career-form reveal delay-1"
      id="careerApplicationForm"
      method="POST"
      onSubmit={onSubmit}
      onChange={(e) => {
        const el = e.target as unknown as HTMLSelectElement;
        if (el.id === "career-pathway") setGuidance(GUIDANCE[el.value] || "");
      }}
    >
      <input name="access_key" type="hidden" value={accessKey} />
      <input name="subject" type="hidden" value="ORIGENNT Careers — New Application" />
      <input name="from_name" type="hidden" value="ORIGENNT Careers Page" />
      <input autoComplete="off" name="botcheck" style={{ display: "none" }} tabIndex={-1} type="checkbox" />
      <input name="form_source" type="hidden" value="ORIGENNT Careers Page" />
      {children}
      <p className="career-form-guidance" id="career-pathway-guidance" aria-live="polite">
        {guidance}
      </p>
      <Captcha />
      <button
        className="primary-button form-submit"
        id="careerSubmitButton"
        type="submit"
        disabled={sending}
        aria-busy={sending ? "true" : undefined}
      >
        {sending ? (
          "Submitting…"
        ) : (
          <>
            Submit application <span aria-hidden="true">→</span>
          </>
        )}
      </button>
      <div
        ref={statusRef}
        aria-live="polite"
        className={status.className}
        data-state={status.state}
        id="careerFormStatus"
        role="status"
      >
        {status.text}
      </div>
      {after}
    </form>
  );
}
