"use client";

import { useEffect } from "react";

/**
 * Class-toggle behaviour of the old our-approach.html inline script, on the server-rendered markup:
 *  - bar charts: add `go` to the fills when their section scrolls into view
 *  - methodology tabs (.mtab -> .mphase), service accordion (.acc-item), FAQ accordion (.faq-item)
 * Renders nothing.
 */
export default function ApproachInteractions() {
  useEffect(() => {
    /* BAR CHART TRIGGER */
    const timers: number[] = [];
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".bar-fill,.dc-bar-fill,.am-fill").forEach((f, i) => {
              timers.push(window.setTimeout(() => f.classList.add("go"), i * 80));
            });
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    document
      .querySelectorAll(".philosophy-section,.moa-section,.chart-section,.roi-section")
      .forEach((el) => bObs.observe(el));

    /* Delegated click handlers: tabs, service accordion, FAQ */
    const onClick = (ev: MouseEvent) => {
      const t = ev.target as Element | null;
      if (!t) return;

      const tab = t.closest<HTMLElement>(".mtab");
      if (tab) {
        document.querySelectorAll(".mtab").forEach((x) => x.classList.remove("active"));
        document.querySelectorAll(".mphase").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById("phase-" + tab.dataset.phase)?.classList.add("active");
        return;
      }

      const head = t.closest(".acc-head");
      if (head) {
        const item = head.closest(".acc-item");
        if (!item) return;
        const wasOpen = item.classList.contains("open");
        document.querySelectorAll(".acc-item").forEach((i) => i.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
        return;
      }

      const q = t.closest(".faq-q");
      if (q) {
        const item = q.closest(".faq-item");
        if (!item) return;
        const was = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
        if (!was) item.classList.add("open");
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      bObs.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
