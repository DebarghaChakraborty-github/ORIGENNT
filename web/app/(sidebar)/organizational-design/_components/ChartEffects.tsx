"use client";

import { useEffect } from "react";

/** Class/attribute-only scroll effects of the old inline script: bar chart fill + donut draw-in. Renders nothing. */
export default function ChartEffects() {
  useEffect(() => {
    const timers: number[] = [];

    const barObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.querySelectorAll(".bc-fill").forEach((fill, i) => {
            timers.push(window.setTimeout(() => fill.classList.add("animate"), i * 120));
          });
          barObs.unobserve(e.target);
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll(".barchart").forEach((el) => barObs.observe(el));

    const donutObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          document.querySelectorAll<SVGElement>(".donut-seg").forEach((seg, i) => {
            const circ = 376.99;
            const orig = seg.getAttribute("stroke-dasharray") ?? "";
            seg.setAttribute("stroke-dasharray", `0 ${circ}`);
            timers.push(
              window.setTimeout(() => {
                seg.style.transition = `stroke-dasharray 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.15}s`;
                seg.setAttribute("stroke-dasharray", orig);
              }, 200),
            );
          });
          donutObs.unobserve(e.target);
        });
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll(".data-section").forEach((el) => donutObs.observe(el));

    return () => {
      barObs.disconnect();
      donutObs.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}
