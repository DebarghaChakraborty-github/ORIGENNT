"use client";

import { useEffect } from "react";

/**
 * Behaviour of the old payroll-compliance.html inline script, minus what the shared pieces cover (cursor, sidebar,
 * .reveal, Razorpay modal, payroll calculator). Delegated class-toggle component working on the server-rendered
 * markup, exactly as the old script did.
 */
export default function PayrollEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };
    const on = (el: Element, type: string, fn: () => void) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    /* BAR CHARTS */
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target
              .querySelectorAll(".bar-fill,.dc-bar-fill")
              .forEach((f, i) => later(() => f.classList.add("go"), i * 100));
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".statutory-section,.penalty-section,.chart-panel").forEach((el) => bObs.observe(el));
    cleanups.push(() => bObs.disconnect());

    /* DONUT */
    const dObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            later(
              () => e.target.querySelectorAll(".dseg").forEach((s, i) => later(() => s.classList.add("go"), i * 160)),
              200,
            );
            dObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll(".donut-wrap").forEach((el) => dObs.observe(el));
    cleanups.push(() => dObs.disconnect());

    /* SERVICES TABS */
    document.querySelectorAll<HTMLElement>(".stab").forEach((tab) => {
      on(tab, "click", () => {
        document.querySelectorAll(".stab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".svc-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById("tab-" + tab.dataset.tab)!.classList.add("active");
      });
    });

    /* FAQ */
    document.querySelectorAll(".faq-q").forEach((q) => {
      on(q, "click", () => {
        const item = q.closest(".faq-item")!;
        const was = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
        if (!was) item.classList.add("open");
      });
    });

    return () => {
      cleanups.forEach((c) => c());
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return null;
}
