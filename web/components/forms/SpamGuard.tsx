"use client";

import { useEffect, useRef, useState } from "react";

/** Nobody fills in a form this fast; bots do. */
const MIN_FILL_MS = 2000;

/** True when the hidden trap inside `scope` was ticked, which only a bot does. */
export function trapTicked(scope: Element | null): boolean {
  return !!scope?.querySelector<HTMLInputElement>('[name="botcheck"]')?.checked;
}

/**
 * Invisible spam checks, used instead of a captcha. Put it inside the <form>, above the submit button.
 * - `botcheck`: a hidden checkbox people never see. Web3Forms rejects any submission where it is ticked.
 * - Time: a submit within 2 seconds of the form appearing is held, with a message so a real person can resend.
 * Needs hCaptcha switched OFF for the form in the Web3Forms dashboard, or every submission is rejected.
 */
export default function SpamGuard() {
  const trapRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const form = trapRef.current?.closest("form");
    if (!form) return;
    const shownAt = performance.now();
    const onSubmit = (event: Event) => {
      if (performance.now() - shownAt >= MIN_FILL_MS) {
        setMessage("");
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      setMessage("That was very quick. Please press send once more.");
    };
    form.addEventListener("submit", onSubmit, true);
    return () => form.removeEventListener("submit", onSubmit, true);
  }, []);

  return (
    <>
      <input
        ref={trapRef}
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: "none" }}
      />
      <div role="alert" style={{ color: "#C91425", fontSize: 13, lineHeight: 1.45 }}>
        {message}
      </div>
    </>
  );
}
