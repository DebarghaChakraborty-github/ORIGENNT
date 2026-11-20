"use client";

import { useEffect } from "react";

/*
 * Inline script of the old insights.html (class/style-only effects):
 *  - .reveal / .reveal-l get .vis at 12% visible; .fwl-bar children scaleX(1) with 150ms stagger
 *  - topbar box-shadow after scrolling 40px
 *  - smooth scrolling for in-page #anchors
 *  - hero metrics (.hm-n) fade/slide in on load
 *  - .cat-card hover turns .cc-count red
 */
export default function InsightsEffects() {
  useEffect(() => {
    const timers: number[] = [];
    const cleanups: (() => void)[] = [];

    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("vis");
          e.target.querySelectorAll<HTMLElement>(".fwl-bar").forEach((b, i) => {
            timers.push(
              window.setTimeout(() => {
                b.style.transform = "scaleX(1)";
                b.style.transition = "transform .6s cubic-bezier(.77,0,.18,1)";
              }, i * 150),
            );
          });
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal, .reveal-l").forEach((el) => ro.observe(el));
    cleanups.push(() => ro.disconnect());

    const tb = document.querySelector<HTMLElement>(".topbar");
    const onScroll = () => {
      if (tb) tb.style.boxShadow = window.scrollY > 40 ? "0 1px 20px rgba(0,0,0,.06)" : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      const onClick = (e: MouseEvent) => {
        let t: Element | null = null;
        try {
          t = document.querySelector(a.getAttribute("href") ?? "");
        } catch {
          t = null; // old script threw on href="#"
        }
        if (t) {
          e.preventDefault();
          t.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
      a.addEventListener("click", onClick);
      cleanups.push(() => a.removeEventListener("click", onClick));
    });

    document.querySelectorAll<HTMLElement>(".hm-n").forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(12px)";
      el.style.transition = `opacity .6s ${0.6 + i * 0.15}s ease, transform .6s ${0.6 + i * 0.15}s ease`;
      timers.push(
        window.setTimeout(() => {
          el.style.opacity = "1";
          el.style.transform = "none";
        }, 100),
      );
    });

    document.querySelectorAll<HTMLElement>(".cat-card").forEach((card) => {
      const enter = () => {
        const count = card.querySelector<HTMLElement>(".cc-count");
        if (count) count.style.color = "var(--red)";
      };
      const leave = () => {
        const count = card.querySelector<HTMLElement>(".cc-count");
        if (count) count.style.color = "";
      };
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", leave);
      });
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      cleanups.forEach((c) => c());
    };
  }, []);
  return null;
}
