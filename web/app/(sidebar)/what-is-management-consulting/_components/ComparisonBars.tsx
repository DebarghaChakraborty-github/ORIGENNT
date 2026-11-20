"use client";

import { useEffect } from "react";

/** Ports the "COMPARISON BARS" script of management-c.html: adds `go` to each `.dc-bar-fill` (staggered 110ms) once `.cmp-section` is 20% visible. Renders nothing. */
export default function ComparisonBars() {
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".dc-bar-fill").forEach((f, i) => {
              timers.push(setTimeout(() => f.classList.add("go"), i * 110));
            });
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".cmp-section").forEach((el) => bObs.observe(el));
    return () => {
      bObs.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
  return null;
}
