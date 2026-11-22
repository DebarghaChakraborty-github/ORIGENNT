"use client";

import { useEffect } from "react";

/**
 * toggleFaq(el) of web_digital_v2.html as a delegated click on the server-rendered .faq-item elements:
 * toggles `open` and sets the item's `.faq-q button` text to "−" / "+". Renders nothing.
 */
export default function FaqToggle() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest(".faq-item");
      if (!el) return;
      el.classList.toggle("open");
      const btn = el.querySelector(".faq-q button");
      if (btn) btn.textContent = el.classList.contains("open") ? "−" : "+";
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
