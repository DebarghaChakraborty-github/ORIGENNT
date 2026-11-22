"use client";

import { useEffect, useState } from "react";

/*
 * Loads a third-party script (Chart.js, Leaflet, Three.js …) from the SAME CDN URL and version the old page
 * used, once per document, and tells the component when its global is ready. Ported page scripts then run
 * their original init code in a useEffect that waits for `ready`.
 *
 *   const ready = useExternalScript("https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js");
 *   useEffect(() => { if (!ready) return; const Chart = (window as any).Chart; … return () => chart.destroy(); }, [ready]);
 *
 * Old pages' exact URLs:
 *   Chart.js 4.4.1  https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js   (management-consulting_, affiliate)
 *   Chart.js 4.4.0  https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js        (web_digital, web_digital_v2)
 *   Leaflet 1.9.4   https://unpkg.com/leaflet@1.9.4/dist/leaflet.js  (+ leaflet.css)        (web_digital, web_digital_v2)
 *   Three.js r128   https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js       (contact)
 */
const pending = new Map<string, Promise<void>>();

export function loadExternalScript(src: string): Promise<void> {
  const existing = pending.get(src);
  if (existing) return existing;
  const promise = new Promise<void>((resolve, reject) => {
    const tag = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (tag?.dataset.loaded === "true") return resolve();
    const script = tag ?? document.createElement("script");
    script.addEventListener("load", () => {
      script.dataset.loaded = "true";
      resolve();
    });
    script.addEventListener("error", () => {
      pending.delete(src);
      reject(new Error(`Failed to load ${src}`));
    });
    if (!tag) {
      script.src = src;
      script.async = true;
      document.head.appendChild(script);
    }
  });
  pending.set(src, promise);
  return promise;
}

/** true once the script has loaded (false while loading or if it failed). */
export function useExternalScript(src: string): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    loadExternalScript(src)
      .then(() => alive && setReady(true))
      .catch((e: unknown) => console.error(e));
    return () => {
      alive = false;
    };
  }, [src]);
  return ready;
}
