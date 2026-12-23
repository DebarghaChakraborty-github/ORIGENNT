"use client";

import { useEffect } from "react";

/*
 * Class/style-only animations of the old inline script (no content changes):
 *  - donut segments (.dseg) get .go when .cat-donut-wrap is 30% visible, staggered 160ms
 *  - bars (.dist-fill,.bar-fill,.am-fill) get .go when .analytics-section / .write-section is 20% visible, 80ms stagger
 *  - .dseg stroke-dasharray animates from "0 238.8" to "<--da> 238.8" when .chart-box is 30% visible
 */
export default function InsightsEffects() {
  useEffect(() => {
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    const dObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.querySelectorAll(".dseg").forEach((s, i) => later(() => s.classList.add("go"), i * 160));
          dObs.unobserve(e.target);
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll(".cat-donut-wrap").forEach((el) => dObs.observe(el));

    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target
            .querySelectorAll(".dist-fill,.bar-fill,.am-fill")
            .forEach((f, i) => later(() => f.classList.add("go"), i * 80));
          bObs.unobserve(e.target);
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".analytics-section,.write-section").forEach((el) => bObs.observe(el));

    document.querySelectorAll<SVGElement>(".dseg").forEach((s) => {
      s.style.strokeDasharray = "0 238.8";
    });
    const dsObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.querySelectorAll<SVGElement>(".dseg").forEach((s, i) => {
            const da = s.style.getPropertyValue("--da") || s.getAttribute("style")?.match(/--da:([^;]+)/)?.[1] || "0";
            later(() => {
              s.style.strokeDasharray = da + " 238.8";
            }, i * 160);
          });
          dsObs.unobserve(e.target);
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll(".chart-box").forEach((el) => dsObs.observe(el));

    return () => {
      dObs.disconnect();
      bObs.disconnect();
      dsObs.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);
  return null;
}
