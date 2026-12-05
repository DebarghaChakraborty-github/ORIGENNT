"use client";

import { useEffect, useRef } from "react";

export type LegacyScript = { src: string } | { name: string; code: string };

declare global {
  interface Window {
    __legacyIslands?: Record<string, Element>;
  }
}

/**
 * Runs a legacy page's own scripts, unchanged, once the page has hydrated (decision D14, Phase 5 sub-apps).
 * Each script becomes a real <script> element appended to <body>, in the old document order, so it runs in
 * the global scope exactly as before (inline onclick= handlers keep finding their functions). External
 * scripts load one after another (like non-async scripts). The old scripts were written for a fresh page
 * load, so handlers they register for `DOMContentLoaded` (and `load`, when the page has already loaded) are
 * collected while the scripts run and called afterwards, in order.
 *
 * Only full page loads are supported (the old pages were separate documents). If the page is entered again
 * by client-side navigation, it reloads itself instead of running the scripts a second time.
 */
export default function LegacyScripts({ id, scripts }: { id: string; scripts: LegacyScript[] }) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = marker.current;
    if (!el) return;
    const ran = (window.__legacyIslands ??= {});
    if (ran[id] === el) return; // React StrictMode re-running the effect on the same element
    if (ran[id]) {
      window.location.reload();
      return;
    }
    ran[id] = el;

    type Handler = EventListenerOrEventListenerObject;
    const deferred: { target: EventTarget; type: string; handler: Handler }[] = [];
    const docAdd = document.addEventListener;
    const winAdd = window.addEventListener;
    function capture(target: EventTarget, original: typeof docAdd) {
      return function (
        this: EventTarget,
        type: string,
        handler: Handler | null,
        options?: boolean | AddEventListenerOptions,
      ) {
        if (
          handler &&
          (type === "DOMContentLoaded" || (type === "load" && target === window && document.readyState === "complete"))
        ) {
          deferred.push({ target, type, handler });
          return;
        }
        return original.call(this, type, handler as Handler, options);
      } as typeof docAdd;
    }
    document.addEventListener = capture(document, docAdd);
    window.addEventListener = capture(window, winAdd as typeof docAdd);

    function run(script: LegacyScript): Promise<void> {
      return new Promise((resolve) => {
        const tag = document.createElement("script");
        if ("src" in script) {
          tag.src = script.src;
          tag.async = false;
          tag.onload = () => resolve();
          tag.onerror = () => resolve(); // a missing script didn't stop the old page either
          document.body.appendChild(tag);
        } else {
          tag.dataset.legacy = script.name;
          tag.textContent = script.code;
          document.body.appendChild(tag); // inline scripts run synchronously here
          resolve();
        }
      });
    }

    (async () => {
      try {
        for (const s of scripts) await run(s);
      } finally {
        document.addEventListener = docAdd;
        window.addEventListener = winAdd;
      }
      for (const { target, type, handler } of deferred) {
        const event = new Event(type);
        try {
          if (typeof handler === "function") handler.call(target, event);
          else handler.handleEvent(event);
        } catch (error) {
          setTimeout(() => {
            throw error; // report like an uncaught error in the old page, without stopping the others
          });
        }
      }
    })();
  }, [id, scripts]);

  return <span ref={marker} hidden data-legacy-island={id} />;
}
