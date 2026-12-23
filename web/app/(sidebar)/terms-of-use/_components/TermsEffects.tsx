"use client";

import { useEffect } from "react";

/**
 * Ports the last inline script of terms-of-use.html: highlights the in-page `.snav-link` that matches the
 * `.terms-section` being read, and smooth-scrolls every `a[href^="#"]` click with an 80px top offset.
 * Renders nothing.
 */
export default function TermsEffects() {
  useEffect(() => {
    const snavLinks = document.querySelectorAll(".snav-link");
    const sections = document.querySelectorAll(".terms-section");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            snavLinks.forEach((l) => l.classList.remove("active"));
            const active = document.querySelector('.snav-link[href="#' + e.target.id + '"]');
            if (active) active.classList.add("active");
          }
        });
      },
      { threshold: 0.3, rootMargin: "-60px 0px -60% 0px" },
    );
    sections.forEach((sec) => io.observe(sec));

    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a) return;
      let target: Element | null = null;
      try {
        // The old script threw on a bare href="#"; guard so the default jump-to-top still happens.
        target = document.querySelector(a.getAttribute("href") ?? "");
      } catch {
        target = null;
      }
      if (target) {
        ev.preventDefault();
        const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      io.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
