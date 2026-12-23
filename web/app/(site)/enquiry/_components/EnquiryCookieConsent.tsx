"use client";

import { useEffect, useState } from "react";

const KEY = "origennt_cookie_preferences_v1";

type Prefs = { essential: true; functional: boolean; analytics: boolean; updatedAt: string };

function readPrefs(): Prefs | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

/**
 * Cookie banner + preferences dialog of the old enquiry.html (inline script, cookie part). The choice is only
 * stored (same localStorage key) and announced with an `origennt:consentchange` event on document; like the
 * old page, nothing optional is loaded or blocked by it (Zoho chat loads regardless).
 */
export default function EnquiryCookieConsent() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the old script showed the banner after reading localStorage
    if (!readPrefs()) setBannerVisible(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialogVisible(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function save(p: { functional: boolean; analytics: boolean }) {
    const prefs: Prefs = {
      essential: true,
      functional: !!p.functional,
      analytics: !!p.analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch {}
    setBannerVisible(false);
    setDialogVisible(false);
    document.dispatchEvent(new CustomEvent("origennt:consentchange", { detail: prefs }));
  }

  return (
    <>
      <div
        aria-label="Cookie preferences"
        id="orx-cookie-banner"
        role="region"
        className={bannerVisible ? "visible" : undefined}
      >
        <strong>Your privacy choices</strong>
        <p>
          Essential storage keeps this website working. Optional functional and analytics storage will remain off unless
          you choose to allow it.
        </p>
        <div id="orx-cookie-actions">
          <button id="cookieEssential" type="button" onClick={() => save({ functional: false, analytics: false })}>
            Essential only
          </button>
          <button
            id="cookieManage"
            type="button"
            onClick={() => {
              const prefs = readPrefs();
              setDialogVisible(true);
              setFunctional(!!prefs?.functional);
              setAnalytics(!!prefs?.analytics);
            }}
          >
            Manage
          </button>
          <button
            className="cookie-accept"
            id="cookieAllow"
            type="button"
            onClick={() => save({ functional: true, analytics: true })}
          >
            Allow optional
          </button>
        </div>
      </div>
      <div
        aria-labelledby="cookieDialogTitle"
        aria-modal="true"
        id="orx-cookie-preferences"
        role="dialog"
        className={dialogVisible ? "visible" : undefined}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDialogVisible(false);
        }}
      >
        <div className="cookie-dialog">
          <h2 id="cookieDialogTitle">Cookie preferences</h2>
          <p>
            Choose whether to permit optional storage. Essential storage is always active for basic site functionality.
          </p>
          <label className="cookie-option">
            <input defaultChecked disabled type="checkbox" />
            <span>
              <strong>Essential</strong>
              <br />
              Required for core website functions and security.
            </span>
          </label>
          <label className="cookie-option">
            <input
              id="cookieFunctional"
              type="checkbox"
              checked={functional}
              onChange={(e) => setFunctional(e.target.checked)}
            />
            <span>
              <strong>Functional</strong>
              <br />
              Enables optional features such as live chat.
            </span>
          </label>
          <label className="cookie-option">
            <input
              id="cookieAnalytics"
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
            />
            <span>
              <strong>Analytics and marketing</strong>
              <br />
              Measurement or marketing technologies, if enabled on this site.
            </span>
          </label>
          <div className="cookie-dialog-actions">
            <button id="cookieCancel" type="button" onClick={() => setDialogVisible(false)}>
              Cancel
            </button>
            <button
              className="primary-button"
              id="cookieSave"
              type="button"
              onClick={() => save({ functional, analytics })}
            >
              Save preferences
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
