"use client";

import { useEffect } from "react";

/*
 * Hero slideshow of the old contact_us.html: rotates `.is-active` across the slides every 5.5 s and
 * restarts the progress bar animation. Class-only effect on server-rendered markup. Renders nothing.
 */
export default function ContactEffects() {
  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>("#contact-page .contact-hero-slide"));
    const progress = document.querySelector<HTMLElement>("#contact-page .contact-hero-progress span");
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    const timer = window.setInterval(() => {
      slides[index]?.classList.remove("is-active");
      index = (index + 1) % slides.length;
      slides[index]?.classList.add("is-active");
      if (progress) {
        progress.classList.remove("run");
        void progress.offsetWidth;
        progress.classList.add("run");
      }
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);
  return null;
}
