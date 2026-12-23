"use client";

import { useEffect, useRef, useState } from "react";
import ZohoSalesIQ from "@/components/integrations/ZohoSalesIQ";

const KEY = "origennt_partner_cookie_consent_v1";

type Consent = { version: 1; essential: true; functional: boolean; analytics: boolean; updatedAt: string };

function read(): Consent | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    return v && v.version === 1 ? v : null;
  } catch {
    return null;
  }
}

/**
 * Cookie banner, preferences modal and "Cookie settings" button of the old partner page (inline script #13).
 * Choice is stored under the same localStorage key. Zoho SalesIQ live chat loads ONLY after the visitor
 * allows functional services (unlike the other site pages); turning it off again removes the widget script
 * tag, exactly like the old code (an already-loaded widget stays until the next page load).
 */
export default function PartnerCookieConsent() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [reopenVisible, setReopenVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [chat, setChat] = useState(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const saveButton = useRef<HTMLButtonElement>(null);

  function apply(v: Consent) {
    setBannerVisible(false);
    setReopenVisible(true);
    if (v.functional) setChat(true);
    else document.getElementById("zsiqscript")?.remove();
    // Existing third-party cookies may persist until cleared in browser settings.
  }

  function save(v: { functional: boolean; analytics: boolean }) {
    const data: Consent = {
      version: 1,
      essential: true,
      functional: !!v.functional,
      analytics: !!v.analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {}
    apply(data);
  }

  function openModal() {
    previousFocus.current = document.activeElement as HTMLElement | null;
    const v = read() || { functional: false, analytics: false };
    setFunctional(!!v.functional);
    setAnalytics(!!v.analytics);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    previousFocus.current?.focus?.();
  }

  // Initial state from storage (old script ran at the end of <body>).
  useEffect(() => {
    const current = read();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads localStorage once after hydration
    if (current) apply(current);
    else {
      setBannerVisible(true);
      setReopenVisible(false);
    }
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    saveButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  return (
    <>
      <section
        className={`partner-cookie-banner${bannerVisible ? " is-visible" : ""}`}
        id="partnerCookieBanner"
        role="region"
        aria-label="Cookie preferences"
        aria-live="polite"
      >
        <div className="partner-cookie-copy">
          <strong>Your privacy choices</strong>
          <p>
            Essential storage keeps this page working. Optional services, including live chat, stay off unless you allow
            them.{" "}
            <a href="https://origennt.com/privacy-policy/" target="_blank" rel="noopener noreferrer">
              Read the privacy notice
            </a>
            .
          </p>
        </div>
        <div className="partner-cookie-actions">
          <button
            className="partner-cookie-btn"
            type="button"
            id="partnerCookieEssential"
            onClick={() => save({ functional: false, analytics: false })}
          >
            Essential only
          </button>
          <button className="partner-cookie-btn" type="button" id="partnerCookieManage" onClick={openModal}>
            Manage
          </button>
          <button
            className="partner-cookie-btn primary"
            type="button"
            id="partnerCookieAllow"
            onClick={() => save({ functional: true, analytics: true })}
          >
            Allow optional
          </button>
        </div>
      </section>
      <div
        className={`partner-cookie-modal${modalOpen ? " is-visible" : ""}`}
        id="partnerCookieModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="partnerCookieTitle"
        aria-describedby="partnerCookieDescription"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="partner-cookie-panel">
          <h2 id="partnerCookieTitle">Privacy preferences</h2>
          <p id="partnerCookieDescription">
            Choose which optional services may load on this device. Essential storage is always active and cannot be
            switched off because it remembers your choice.
          </p>
          <div className="partner-cookie-option">
            <div>
              <strong>Essential storage</strong>
              <small>Stores your consent choice and supports basic page functionality.</small>
            </div>
            <input type="checkbox" defaultChecked disabled aria-label="Essential storage always active" />
          </div>
          <div className="partner-cookie-option">
            <div>
              <strong>Functional services</strong>
              <small>Enables optional tools such as ORIGENNT live chat.</small>
            </div>
            <input
              type="checkbox"
              id="partnerCookieFunctional"
              checked={functional}
              onChange={(e) => setFunctional(e.target.checked)}
            />
          </div>
          <div className="partner-cookie-option">
            <div>
              <strong>Analytics and marketing</strong>
              <small>
                Allows measurement or marketing scripts if added in the future. None are activated by this preference
                code.
              </small>
            </div>
            <input
              type="checkbox"
              id="partnerCookieAnalytics"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
            />
          </div>
          <div className="partner-cookie-modal-actions">
            <button
              className="partner-cookie-settings-link"
              type="button"
              id="partnerCookieCancel"
              onClick={closeModal}
            >
              Cancel
            </button>
            <button
              className="partner-cookie-btn"
              type="button"
              id="partnerCookieSaveEssential"
              onClick={() => {
                save({ functional: false, analytics: false });
                closeModal();
              }}
            >
              Essential only
            </button>
            <button
              ref={saveButton}
              className="partner-cookie-btn primary"
              type="button"
              id="partnerCookieSave"
              onClick={() => {
                save({ functional, analytics });
                closeModal();
              }}
            >
              Save choices
            </button>
          </div>
        </div>
      </div>
      <button
        className="partner-cookie-settings-link"
        type="button"
        id="partnerCookieReopen"
        onClick={openModal}
        style={{
          position: "fixed",
          zIndex: "9997",
          left: "12px",
          bottom: "10px",
          background: "rgba(255,255,255,.94)",
          border: "1px solid #ded9d5",
          borderRadius: "999px",
          padding: "8px 12px",
          boxShadow: "0 4px 18px rgba(0,0,0,.09)",
          display: reopenVisible ? "block" : "none",
        }}
      >
        Cookie settings
      </button>
      {chat && <ZohoSalesIQ />}
    </>
  );
}
