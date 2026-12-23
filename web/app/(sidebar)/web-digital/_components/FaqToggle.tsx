"use client";

import { useEffect } from "react";

/**
 * toggleFaq(header) of web_digital.html as a delegated click on the server-rendered .faq-q headers:
 * closes every .faq-item, then opens the clicked one unless it was open. Class toggles only; renders nothing.
 */
export default function FaqToggle() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const header = (e.target as Element | null)?.closest(".faq-q");
      const item = header?.parentElement;
      if (!item) return;
      const was = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!was) item.classList.add("open");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
