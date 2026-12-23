"use client";

import { useEffect } from "react";

/**
 * Port of the old campus.html inline script (everything except cursor / hamburger / overlay / reveal, which the
 * shared SidebarShell and RevealObserver cover). Delegated DOM effect component: the page markup is a large static
 * tree, and the old script only toggled classes / text on it, so the same class names and ids are kept and
 * toggled here (bar charts, donut, counters, audience tabs + hero pills, FAQ accordion, carousel).
 */
export default function CampusEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers: number[] = [];
    const rafs: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    /* BAR CHARTS */
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target
              .querySelectorAll(".bar-fill,.cv-fill")
              .forEach((f, i) => later(() => f.classList.add("go"), i * 100));
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.25 },
    );
    document.querySelectorAll(".chart-panel,.comp-visual").forEach((el) => bObs.observe(el));
    cleanups.push(() => bObs.disconnect());

    /* DONUT */
    const dObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            later(
              () => e.target.querySelectorAll(".dseg").forEach((sg, i) => later(() => sg.classList.add("go"), i * 160)),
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

    /* COUNTERS (the number is the first text node; the <sup> suffix stays as rendered) */
    const cObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>(".cntr").forEach((el) => {
              const tgt = parseFloat(el.dataset.t ?? "0");
              const isF = tgt % 1 !== 0;
              const dur = 1800;
              const st = performance.now();
              const textNode = Array.from(el.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
              const fr = (now: number) => {
                const p = Math.min((now - st) / dur, 1);
                const ease = 1 - Math.pow(1 - p, 3);
                const v = isF ? (tgt * ease).toFixed(1) : Math.round(tgt * ease);
                if (textNode) textNode.nodeValue = String(typeof v === "number" && v >= 1000 ? v.toLocaleString() : v);
                if (p < 1) rafs.push(requestAnimationFrame(fr));
              };
              rafs.push(requestAnimationFrame(fr));
            });
            cObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll(".outcomes-grid").forEach((el) => cObs.observe(el));
    cleanups.push(() => cObs.disconnect());

    /* AUDIENCE TABS */
    document.querySelectorAll<HTMLElement>(".aud-btn").forEach((btn) => {
      const onClick = () => {
        document.querySelectorAll(".aud-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".aud-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("aud-" + btn.dataset.aud)?.classList.add("active");
      };
      btn.addEventListener("click", onClick);
      cleanups.push(() => btn.removeEventListener("click", onClick));
    });

    /* AUDIENCE PILLS (hero) */
    document.querySelectorAll<HTMLElement>(".ap").forEach((pill, i) => {
      const onClick = (e: Event) => {
        e.preventDefault();
        document.querySelectorAll(".ap").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const tabs = ["colleges", "companies", "students"];
        const btn = document.querySelector<HTMLElement>(`.aud-btn[data-aud="${tabs[i]}"]`);
        if (btn) btn.click();
        document.getElementById("college-section")?.scrollIntoView({ behavior: "smooth" });
      };
      pill.addEventListener("click", onClick);
      cleanups.push(() => pill.removeEventListener("click", onClick));
    });

    /* FAQ */
    document.querySelectorAll(".faq-q").forEach((q) => {
      const onClick = () => {
        const item = q.closest(".faq-item");
        if (!item) return;
        const was = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((it) => it.classList.remove("open"));
        if (!was) item.classList.add("open");
      };
      q.addEventListener("click", onClick);
      cleanups.push(() => q.removeEventListener("click", onClick));
    });

    /* CAROUSEL */
    const track = document.getElementById("carTrack");
    if (track) {
      let cur2 = 0;
      const total = 3;
      const goTo = (i: number) => {
        cur2 = i;
        track.style.transform = `translateX(-${i * (track.parentElement as HTMLElement).offsetWidth}px)`;
        document.querySelectorAll(".cdot").forEach((d, j) => d.classList.toggle("active", j === i));
        const num = document.getElementById("carNum");
        if (num) num.textContent = String(i + 1).padStart(2, "0");
      };
      const add = (el: EventTarget | null, ev: string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
        if (!el) return;
        el.addEventListener(ev, fn as EventListener, opts);
        cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
      };
      add(document.getElementById("carNext"), "click", () => goTo((cur2 + 1) % total));
      add(document.getElementById("carPrev"), "click", () => goTo((cur2 - 1 + total) % total));
      document.querySelectorAll<HTMLElement>(".cdot").forEach((d) => add(d, "click", () => goTo(+(d.dataset.i ?? 0))));
      let tx = 0;
      add(track, "touchstart", (e: TouchEvent) => (tx = e.touches[0].clientX), { passive: true });
      add(track, "touchend", (e: TouchEvent) => {
        const dx = tx - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) goTo(dx > 0 ? (cur2 + 1) % total : (cur2 - 1 + total) % total);
      });
      add(window, "resize", () => goTo(cur2));
    }

    return () => {
      cleanups.forEach((fn) => fn());
      timers.forEach((t) => clearTimeout(t));
      rafs.forEach((r) => cancelAnimationFrame(r));
    };
  }, []);

  return null;
}
