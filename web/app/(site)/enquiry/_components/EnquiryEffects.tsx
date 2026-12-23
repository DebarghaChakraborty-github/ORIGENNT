"use client";

import { useEffect } from "react";

/**
 * Hero background slideshow of the old enquiry.html: every 2s the next `.contact-hero-slide` gets `is-active`
 * and the progress bar's `run` animation restarts. Skipped with prefers-reduced-motion. Renders nothing.
 */
export default function EnquiryEffects() {
  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>("#contact-page .contact-hero-slide"));
    const progress = document.querySelector<HTMLElement>("#contact-page .contact-hero-progress span");
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    const timer = window.setInterval(() => {
      slides[index].classList.remove("is-active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("is-active");
      if (progress) {
        progress.classList.remove("run");
        void progress.offsetWidth;
        progress.classList.add("run");
      }
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);
  return null;
}
