"use client";

import { useEffect } from "react";

/**
 * Behaviour of the old talent-acquisition.html inline script, minus what the shared pieces cover
 * (cursor, sidebar, .reveal, Razorpay modal, fee calculator). It works on the server-rendered markup by toggling
 * classes / styles exactly as the old script did (delegated class-toggle component — the markup is a very large
 * static tree and React never re-renders it).
 */
export default function TalentEffects() {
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
    const on = (
      el: Element | Window | Document,
      type: string,
      fn: (e: never) => void,
      opts?: AddEventListenerOptions,
    ) => {
      el.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => el.removeEventListener(type, fn as EventListener, opts));
    };
    const byId = (id: string) => document.getElementById(id);

    /* BAR CHARTS */
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target
              .querySelectorAll(".bar-fill,.gap-supply,.gap-demand,.ip-db-fill,.cv-fill")
              .forEach((f, i) => later(() => f.classList.add("go"), i * 100));
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".chart-panel,.gap-visual,.ip-content,.comp-visual").forEach((el) => bObs.observe(el));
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

    /* INDUSTRY DROPDOWN */
    function toggleIndDropdown() {
      byId("indTrigger")!.classList.toggle("open");
      byId("indDropdown")!.classList.toggle("open");
    }
    function selectIndustry(id: string, label: string, el: Element) {
      document.querySelectorAll(".ind-option").forEach((o) => o.classList.remove("active"));
      el.classList.add("active");
      byId("indTriggerText")!.textContent = label;
      byId("indTrigger")!.classList.remove("open");
      byId("indDropdown")!.classList.remove("open");
      document.querySelectorAll(".ind-panel").forEach((p) => p.classList.remove("active"));
      byId("panel-" + id)!.classList.add("active");
      // trigger bar animations for newly visible panel
      later(() => {
        document.querySelectorAll<HTMLElement>("#panel-" + id + " .ip-db-fill").forEach((f) => {
          f.style.width = f.style.width || "0";
          later(() => (f.style.width = ""), 50);
        });
      }, 100);
    }
    on(document, "click", (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest("[data-toggle-ind]")) toggleIndDropdown();
      const opt = t.closest<HTMLElement>("[data-sel-ind]");
      if (opt) selectIndustry(opt.dataset.selInd!, opt.dataset.selLabel!, opt);
    });
    on(document, "click", (e: MouseEvent) => {
      if (!(e.target as Element).closest(".ind-selector")) {
        byId("indTrigger")!.classList.remove("open");
        byId("indDropdown")!.classList.remove("open");
      }
    });

    /* SERVICES TABS */
    document.querySelectorAll<HTMLElement>(".svc-tab").forEach((tab) => {
      on(tab, "click", () => {
        document.querySelectorAll(".svc-tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".svc-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        byId("tab-" + tab.dataset.tab)!.classList.add("active");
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

    /* CAROUSEL */
    const track = byId("carTrack")!;
    let cur2 = 0;
    const total = 3;
    function goTo(i: number) {
      cur2 = i;
      track.style.transform = `translateX(-${i * track.parentElement!.offsetWidth}px)`;
      document.querySelectorAll(".cdot").forEach((d, j) => d.classList.toggle("active", j === i));
      byId("carNum")!.textContent = String(i + 1).padStart(2, "0");
    }
    on(byId("carNext")!, "click", () => goTo((cur2 + 1) % total));
    on(byId("carPrev")!, "click", () => goTo((cur2 - 1 + total) % total));
    document.querySelectorAll<HTMLElement>(".cdot").forEach((d) => on(d, "click", () => goTo(+d.dataset.i!)));
    let tx = 0;
    on(track, "touchstart", (e: TouchEvent) => (tx = e.touches[0].clientX), { passive: true });
    on(track, "touchend", (e: TouchEvent) => {
      const dx = tx - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 50) goTo(dx > 0 ? (cur2 + 1) % total : (cur2 - 1 + total) % total);
    });
    on(window, "resize", () => goTo(cur2));

    return () => {
      cleanups.forEach((c) => c());
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return null;
}
