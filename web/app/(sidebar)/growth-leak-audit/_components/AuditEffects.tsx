"use client";

import { useEffect } from "react";

/** Preview-bar fill, FAQ accordion and smooth in-page anchors of the old growth-leak-audit.html. */
export default function AuditEffects() {
  useEffect(() => {
    // PREVIEW BARS
    const barTargets: Record<string, number> = { pb1: 67, pb2: 43, pb3: 72, pb4: 38, pb5: 55 };
    let timer: ReturnType<typeof setTimeout> | undefined;
    const barObs = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          timer = setTimeout(() => {
            Object.entries(barTargets).forEach(([id, w]) => {
              const el = document.getElementById(id);
              if (el) el.style.width = w + "%";
            });
          }, 300);
          barObs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    const prevSec = document.querySelector(".preview-section");
    if (prevSec) barObs.observe(prevSec);

    // FAQ (class toggle on static markup)
    const onFaq = (e: Event) => {
      const q = (e.target as Element).closest(".faq-q");
      if (!q) return;
      const item = q.closest(".faq-item");
      if (!item) return;
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    };
    document.addEventListener("click", onFaq);

    // SMOOTH ANCHORS
    const onAnchor = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const a = (e.target as Element).closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      let t: Element | null = null;
      try {
        t = href ? document.querySelector(href) : null;
      } catch {
        t = null;
      }
      if (t) {
        e.preventDefault();
        t.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    document.addEventListener("click", onAnchor);

    return () => {
      barObs.disconnect();
      if (timer) clearTimeout(timer);
      document.removeEventListener("click", onFaq);
      document.removeEventListener("click", onAnchor);
    };
  }, []);

  return null;
}
