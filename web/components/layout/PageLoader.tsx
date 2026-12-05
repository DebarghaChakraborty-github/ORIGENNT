"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import s from "./PageLoader.module.css";

const MESSAGES = ["Preparing your experience", "Connecting the business system", "Bringing strategy into focus"];
const MIN_VISIBLE_MS = 700;
const FAILSAFE_MS = 2600;
const FADE_MS = 700;

// The loader lives in the route-group layouts (not the root layout, so the offers page, which never had it, doesn't get it).
// A client-side navigation into another group mounts a new instance: it must not show again.
let shownThisDocument = false;

/**
 * The ORIGENNT seal loader (port of assets/page-loader.js and the #orx-page-loader markup/CSS of the
 * old index.html). It is server-rendered, so it covers the first paint, and closes once the window
 * has loaded (shown at least 700 ms, never longer than 2.6 s). It only runs on a full page load,
 * not on client-side navigations (also not when navigating into another route group, which mounts a new one).
 */
export default function PageLoader() {
  const [message, setMessage] = useState(0);
  const [phase, setPhase] = useState<"visible" | "hiding" | "gone">(() => (shownThisDocument ? "gone" : "visible"));

  useEffect(() => {
    if (shownThisDocument) return;
    const started = performance.now();
    let closed = false;
    const timers: number[] = [];
    const rotate = window.setInterval(() => setMessage((i) => (i + 1) % MESSAGES.length), 850);

    function close() {
      if (closed) return;
      const elapsed = performance.now() - started;
      if (elapsed < MIN_VISIBLE_MS) {
        timers.push(window.setTimeout(close, MIN_VISIBLE_MS - elapsed));
        return;
      }
      closed = true;
      shownThisDocument = true;
      window.clearInterval(rotate);
      setPhase("hiding");
      document.documentElement.classList.add("orx-loader-ready");
      timers.push(window.setTimeout(() => setPhase("gone"), FADE_MS));
    }

    if (document.readyState === "complete") close();
    else window.addEventListener("load", close, { once: true });
    timers.push(window.setTimeout(close, FAILSAFE_MS)); // never trap visitors behind the loader

    return () => {
      window.clearInterval(rotate);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", close);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      id="orx-page-loader"
      className={`${s.pageLoader}${phase === "hiding" ? " is-hidden" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading ORIGENNT"
    >
      <div className="loader-inner">
        <div className="loader-seal-wrap">
          <Image
            src="/origennt_seal.png"
            alt="ORIGENNT Private Limited company seal"
            width={1254}
            height={1254}
            sizes="176px"
            preload
          />
        </div>
        <div className="loader-eyebrow">Management Consulting · Business Enablement</div>
        <div className="loader-wordmark">ORIGENNT</div>
        <div className="loader-subline">Structure. Strategy. Execution.</div>
        <div className="loader-status" id="orx-loader-status">
          {phase === "hiding" ? "Ready" : MESSAGES[message]}
        </div>
        <div className="loader-bar" aria-hidden="true">
          <i></i>
        </div>
      </div>
      <div className="loader-foot">ORIGENNT PRIVATE LIMITED · BHUBANESWAR, INDIA</div>
    </div>
  );
}
