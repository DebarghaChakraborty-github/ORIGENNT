"use client";

import { useEffect } from "react";

/*
 * The old page's inline script minus cursor/hamburger/overlay/reveal (SidebarShell + RevealObserver) and the
 * Razorpay modal (AuditRzpModal). The markup is large and static and the old script only toggles classes /
 * sets text on it, so this is a delegated DOM-effects component (brief: allowed for big static trees).
 * Ported: bar fills, donut segments, counters, audit tabs, FAQ accordion, carousel, ROI calculator.
 */
export default function AuditEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers: number[] = [];
    const rafs: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const observe = (selector: string, threshold: number, onHit: (el: Element) => void) => {
      const o = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              onHit(e.target);
              o.unobserve(e.target);
            }
          });
        },
        { threshold },
      );
      document.querySelectorAll(selector).forEach((el) => o.observe(el));
      cleanups.push(() => o.disconnect());
    };

    // CHARTS — bar fills
    observe(".viz-panel,.comp-bars", 0.25, (el) => {
      el.querySelectorAll(".bar-fill,.cb-fill").forEach((f, i) => later(() => f.classList.add("go"), i * 90));
    });

    // DONUT animation
    observe("#donutSvg", 0.3, () => {
      later(
        () => document.querySelectorAll(".seg").forEach((sg, i) => later(() => sg.classList.add("go"), i * 180)),
        300,
      );
    });

    // COUNTER animation
    observe(".dark-stats", 0.3, (el) => {
      el.querySelectorAll<HTMLElement>(".counter-d").forEach((c) => {
        const tgt = parseFloat(c.dataset.t ?? "");
        const suf = c.dataset.s || "";
        const isF = tgt % 1 !== 0;
        const dur = 1800;
        const st = performance.now();
        const fr = (now: number) => {
          const p = Math.min((now - st) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          const v = isF ? (tgt * ease).toFixed(1) : Math.round(tgt * ease);
          c.textContent = String(v);
          const sup = document.createElement("sup");
          sup.textContent = suf;
          c.appendChild(sup);
          if (p < 1) rafs.push(requestAnimationFrame(fr));
        };
        rafs.push(requestAnimationFrame(fr));
      });
    });

    // AUDIT TABS
    document.querySelectorAll<HTMLElement>(".atab").forEach((tab) => {
      const h = () => {
        document.querySelectorAll(".atab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".audit-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById("panel-" + tab.dataset.panel)?.classList.add("active");
      };
      tab.addEventListener("click", h);
      cleanups.push(() => tab.removeEventListener("click", h));
    });

    // FAQ
    document.querySelectorAll(".faq-q").forEach((q) => {
      const h = () => {
        const item = q.closest(".faq-item");
        if (!item) return;
        const was = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
        if (!was) item.classList.add("open");
      };
      q.addEventListener("click", h);
      cleanups.push(() => q.removeEventListener("click", h));
    });

    // CAROUSEL
    const track = document.getElementById("carTrack");
    if (track) {
      let cur2 = 0;
      const total = 3;
      const goTo = (i: number) => {
        cur2 = i;
        track.style.transform = `translateX(-${i * (track.parentElement?.offsetWidth ?? 0)}px)`;
        document.querySelectorAll(".cdot").forEach((d, j) => d.classList.toggle("active", j === i));
        const num = document.getElementById("carNum");
        if (num) num.textContent = String(i + 1).padStart(2, "0");
      };
      const on = (el: EventTarget | null, ev: string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
        if (!el) return;
        el.addEventListener(ev, fn as EventListener, opts);
        cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
      };
      on(document.getElementById("carNext"), "click", () => goTo((cur2 + 1) % total));
      on(document.getElementById("carPrev"), "click", () => goTo((cur2 - 1 + total) % total));
      document.querySelectorAll<HTMLElement>(".cdot").forEach((d) => on(d, "click", () => goTo(+(d.dataset.i ?? 0))));
      let tx = 0;
      on(track, "touchstart", (e: TouchEvent) => (tx = e.touches[0].clientX), { passive: true });
      on(track, "touchend", (e: TouchEvent) => {
        const dx = tx - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) goTo(dx > 0 ? (cur2 + 1) % total : (cur2 - 1 + total) % total);
      });
      on(window, "resize", () => goTo(cur2));
    }

    // ROI CALCULATOR
    const revSl = document.getElementById("revSlider") as HTMLInputElement | null;
    const empSl = document.getElementById("empSlider") as HTMLInputElement | null;
    const ageSl = document.getElementById("ageSlider") as HTMLInputElement | null;
    if (revSl && empSl && ageSl) {
      const calcROI = () => {
        const rev = +revSl.value,
          emp = +empSl.value,
          age = +ageSl.value;
        document.getElementById("revVal")!.textContent = "₹" + rev + " L";
        document.getElementById("empVal")!.textContent = String(emp);
        document.getElementById("ageVal")!.textContent = age + " yrs";
        // heuristic: 10–18% of revenue, scaled by employees and age
        const baseRate = 0.1 + Math.min(emp / 500, 1) * 0.08 + Math.min(1 / age, 0.05);
        const est = Math.round(rev * baseRate);
        const res = document.getElementById("roiResult")!;
        res.textContent = "₹" + est;
        const span = document.createElement("span");
        span.textContent = "L";
        res.appendChild(span);
      };
      [revSl, empSl, ageSl].forEach((sl) => {
        sl.addEventListener("input", calcROI);
        cleanups.push(() => sl.removeEventListener("input", calcROI));
      });
      calcROI();
    }

    return () => {
      cleanups.forEach((c) => c());
      timers.forEach((t) => clearTimeout(t));
      rafs.forEach((r) => cancelAnimationFrame(r));
    };
  }, []);

  return null;
}
