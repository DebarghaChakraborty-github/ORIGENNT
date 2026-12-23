"use client";

import { useEffect, useRef, useState } from "react";

const KEY = "origennt_cookie_preferences_v1";

type Prefs = { essential: true; functional: boolean; analytics: boolean; updatedAt: string };

/*
 * The old contact_us.html cookie banner + preferences dialog (rendered after the footer there).
 * Same markup/ids/classes, same localStorage key and record, same `origennt:consentchange` event.
 * Like the old page, no optional technology is gated by the choice (Zoho chat loads regardless).
 */
export default function CookiePreferences() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const prefs = useRef<Prefs | null>(null);
  const functional = useRef<HTMLInputElement>(null);
  const analytics = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      prefs.current = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch {}
    if (!prefs.current) setBannerVisible(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialogVisible(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function save(p: { functional: boolean; analytics: boolean }) {
    prefs.current = {
      essential: true,
      functional: !!p.functional,
      analytics: !!p.analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs.current));
    } catch {}
    setBannerVisible(false);
    setDialogVisible(false);
    document.dispatchEvent(new CustomEvent("origennt:consentchange", { detail: prefs.current }));
  }

  function manage() {
    setDialogVisible(true);
    if (functional.current) functional.current.checked = !!prefs.current?.functional;
    if (analytics.current) analytics.current.checked = !!prefs.current?.analytics;
  }

  return (
    <>
      <div
        id="orx-cookie-banner"
        className={bannerVisible ? "visible" : undefined}
        role="region"
        aria-label="Cookie preferences"
      >
        <strong>Your privacy choices</strong>
        <p>
          Essential storage keeps this website working. Optional functional and analytics storage will remain off unless
          you choose to allow it.
        </p>
        <div id="orx-cookie-actions">
          <button type="button" id="cookieEssential" onClick={() => save({ functional: false, analytics: false })}>
            Essential only
          </button>
          <button type="button" id="cookieManage" onClick={manage}>
            Manage
          </button>
          <button
            type="button"
            className="cookie-accept"
            id="cookieAllow"
            onClick={() => save({ functional: true, analytics: true })}
          >
            Allow optional
          </button>
        </div>
      </div>
      <div
        id="orx-cookie-preferences"
        ref={dialog}
        className={dialogVisible ? "visible" : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookieDialogTitle"
        onClick={(e) => {
          if (e.target === dialog.current) setDialogVisible(false);
        }}
      >
        <div className="cookie-dialog">
          <h2 id="cookieDialogTitle">Cookie preferences</h2>
          <p>
            Choose whether to permit optional storage. Essential storage is always active for basic site functionality.
          </p>
          <label className="cookie-option">
            <input type="checkbox" defaultChecked disabled />
            <span>
              <strong>Essential</strong>
              <br />
              Required for core website functions and security.
            </span>
          </label>
          <label className="cookie-option">
            <input type="checkbox" id="cookieFunctional" ref={functional} />
            <span>
              <strong>Functional</strong>
              <br />
              Enables optional features such as live chat.
            </span>
          </label>
          <label className="cookie-option">
            <input type="checkbox" id="cookieAnalytics" ref={analytics} />
            <span>
              <strong>Analytics and marketing</strong>
              <br />
              Measurement or marketing technologies, if enabled on this site.
            </span>
          </label>
          <div className="cookie-dialog-actions">
            <button type="button" id="cookieCancel" onClick={() => setDialogVisible(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="primary-button"
              id="cookieSave"
              onClick={() =>
                save({ functional: !!functional.current?.checked, analytics: !!analytics.current?.checked })
              }
            >
              Save preferences
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
