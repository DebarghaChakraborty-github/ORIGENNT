"use client";

import { saveSubmission } from "@/lib/forms/save";

import { useState, type FormEvent, type ReactNode } from "react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

type Props = {
  /** Web3Forms access key. Read it on the server from WEB3FORMS_KEY (see lib/web3forms.ts) and pass it in. */
  accessKey: string;
  /** Email subject Web3Forms uses for the notification. */
  subject: string;
  fromName?: string;
  /**
   * "native" (default): a plain POST form, exactly like the old pages — the visitor lands on the
   * Web3Forms confirmation page. Works without JavaScript.
   * "ajax": submits with fetch and shows the result in the form's status line instead.
   */
  mode?: "native" | "ajax";
  /** Class of the element that shows the ajax status; rendered at the end of the form. */
  statusClassName?: string;
  className?: string;
  id?: string;
  /** The page's own fields and submit button (each old page has its own form layout). */
  children: ReactNode;
};

type Status = { state: "idle" | "sending" | "ok" | "error"; message: string };

/** Web3Forms enquiry form shared by the index, contact, careers, enquiry and partner pages. */
export default function EnquiryForm({
  accessKey,
  subject,
  fromName = "ORIGENNT Website",
  mode = "native",
  statusClassName = "form-status",
  className,
  id,
  children,
}: Props) {
  const [status, setStatus] = useState<Status>({ state: "idle", message: "" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    saveSubmission("home-enquiry", event.currentTarget);
    if (mode !== "ajax") return; // native POST
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: "sending", message: "Sending…" });
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (response.ok && result.success) {
        form.reset();
        setStatus({ state: "ok", message: "Thank you. Your enquiry has been sent — our team will follow up." });
      } else {
        setStatus({ state: "error", message: result.message ?? "The enquiry could not be sent. Please try again." });
      }
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  return (
    <form className={className} id={id} action={WEB3FORMS_ENDPOINT} method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="access_key" value={accessKey} /> <input type="hidden" name="subject" value={subject} />{" "}
      <input type="hidden" name="from_name" value={fromName} />
      {children}
      {mode === "ajax" && (
        <div className={statusClassName} data-state={status.state} aria-live="polite">
          {status.message}
        </div>
      )}
    </form>
  );
}
