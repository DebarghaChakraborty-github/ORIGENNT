"use client";

import { saveSubmission } from "@/lib/forms/save";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import styles from "./EnquiryForm.module.css";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

type Props = {
  /** Web3Forms access key. Read it on the server from WEB3FORMS_KEY (see lib/web3forms.ts) and pass it in. */
  accessKey: string;
  /** Email subject Web3Forms uses for the notification. */
  subject: string;
  fromName?: string;
  submitLabel?: string;
  className?: string;
  id?: string;
  /** The form's heading and fields. The submit button and result are rendered here. */
  children: ReactNode;
};

type State = "idle" | "sending" | "sent" | "error";

/**
 * Homepage enquiry form. Sends with fetch, so the visitor stays on the page: the card turns green with a tick on
 * success, and keeps everything typed on failure. Without JavaScript it still posts normally to Web3Forms.
 */
export default function EnquiryForm({
  accessKey,
  subject,
  fromName = "ORIGENNT Website",
  submitLabel = "Send Enquiry →",
  className,
  id,
  children,
}: Props) {
  const [state, setState] = useState<State>("idle");
  const [height, setHeight] = useState<number>();
  const successRef = useRef<HTMLDivElement>(null);

  // The button that had focus is gone, so move focus to the result (screen readers announce it).
  useEffect(() => {
    if (state !== "sent") return;
    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [state]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const body = new FormData(form);
    setState("sending");
    saveSubmission("home-enquiry", form);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("rejected");
      // Keep the card's size on wide screens so the section does not jump.
      setHeight(window.innerWidth > 900 ? form.offsetHeight : undefined);
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const sent = state === "sent";
  return (
    <form
      className={className}
      id={id}
      action={WEB3FORMS_ENDPOINT}
      method="POST"
      onSubmit={onSubmit}
      data-sent={sent || undefined}
      style={sent ? { background: "#0b7a43", minHeight: height } : undefined}
    >
      <input type="hidden" name="access_key" value={accessKey} /> <input type="hidden" name="subject" value={subject} />{" "}
      <input type="hidden" name="from_name" value={fromName} />
      {/* Hidden, not removed, so "Send another" brings the same fields back. */}
      <div style={{ display: sent ? "none" : "contents" }}>
        {children}
        <button className="primary-button form-submit" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
        <div className={`form-status${state === "error" ? " error" : ""}`} aria-live="polite">
          {state === "error" && "Your enquiry could not be sent. Please try again, or message us on WhatsApp."}
        </div>
      </div>
      {sent && (
        <div ref={successRef} className={styles.success} role="status" tabIndex={-1}>
          <svg className={styles.tick} viewBox="0 0 72 72" aria-hidden="true">
            <circle cx="36" cy="36" r="33" />
            <path d="M22 37.5 32 47.5 51 27" pathLength={1} />
          </svg>
          <div className={styles.title}>Enquiry sent</div>
          <div className={styles.text}>Thank you. Our team will review it and get back to you.</div>
          <button type="button" className={styles.again} onClick={() => setState("idle")}>
            Send another enquiry
          </button>
        </div>
      )}
    </form>
  );
}
