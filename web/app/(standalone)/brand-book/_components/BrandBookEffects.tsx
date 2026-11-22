"use client";

import { useEffect } from "react";

const REVEAL_TARGETS = [
  ".hero-content",
  ".hero-foot",
  ".brandbook-feature .cover-visual",
  ".brandbook-feature .cover-copy",
  ".section-head",
  ".content-card",
  ".visual-caption",
  ".visual-tile",
  ".system-card",
  ".quote",
  ".final-cta",
  ".footer-top",
].join(",");

/** Port of the old brand-book.html inline script: nav scroll state, scroll reveal, pointer glow. */
export default function BrandBookEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    const nav = document.querySelector(".nav");
    const onScroll = () => {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 35);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_TARGETS));
    targets.forEach((el, i) => {
      el.setAttribute(
        "data-reveal",
        el.classList.contains("cover-visual") ? "left" : el.classList.contains("cover-copy") ? "right" : "up",
      );
      if (
        el.classList.contains("content-card") ||
        el.classList.contains("system-card") ||
        el.classList.contains("visual-tile")
      ) {
        el.style.setProperty("--reveal-delay", `${(i % 3) * 85}ms`);
      }
    });
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.add("reveal-ready");
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -45px 0px" },
      );
      targets.forEach((el) => observer.observe(el));
      cleanups.push(() => {
        observer.disconnect();
        document.body.classList.remove("reveal-ready");
      });
    } else {
      targets.forEach((el) => el.classList.add("is-visible"));
    }

    if (
      window.matchMedia("(hover:hover) and (pointer:fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.querySelectorAll<HTMLElement>(".content-card,.system-card,.visual-tile").forEach((card) => {
        const onMove = (event: PointerEvent) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--glow-x", `${event.clientX - r.left}px`);
          card.style.setProperty("--glow-y", `${event.clientY - r.top}px`);
        };
        card.addEventListener("pointermove", onMove, { passive: true });
        cleanups.push(() => card.removeEventListener("pointermove", onMove));
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
