"use client";

import { useEffect } from "react";

/** Marks the `.sticky-link` of the `.pol-section` currently in view as `active` (old inline script). Renders nothing. */
export default function StickyNavSpy() {
  useEffect(() => {
    const sections = document.querySelectorAll(".pol-section");
    const stickyLinks = document.querySelectorAll(".sticky-link");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            stickyLinks.forEach((l) => l.classList.remove("active"));
            const active = document.querySelector(`.sticky-link[href="#${e.target.id}"]`);
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-64px 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return null;
}
