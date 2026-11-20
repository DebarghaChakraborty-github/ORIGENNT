"use client";

import { useEffect, useRef, useState } from "react";

const items = [
  { target: 31, suffix: "%", label: "Average efficiency improvement across redesigned units" },
  { target: 2.6, suffix: "x", label: "Faster decision-making in restructured governance models" },
  { target: 44, suffix: "pts", label: "Average uplift in employee role clarity scores (survey-based)" },
  { target: 89, suffix: "%", label: "Of engagements delivered within agreed scope and timeline" },
];

/** Outcome numbers grid; counts up (1.6s, ease-out cubic) the first time 40% of it is visible. */
export default function Numbers() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number | null>(null); // null = show final values

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const start = performance.now();
          const frame = (now: number) => {
            const p = Math.min((now - start) / 1600, 1);
            setProgress(1 - Math.pow(1 - p, 3));
            if (p < 1) raf = requestAnimationFrame(frame);
          };
          raf = requestAnimationFrame(frame);
          observer.unobserve(e.target);
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(grid);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="numbers-grid reveal" ref={gridRef} style={{ transitionDelay: ".15s" }}>
      {items.map((it) => {
        const ease = progress ?? 1;
        const val = it.target % 1 !== 0 ? (it.target * ease).toFixed(1) : Math.round(it.target * ease);
        return (
          <div className="num-card" key={it.label}>
            <div className="num-val">
              {val}
              <sup>{it.suffix}</sup>
            </div>
            <div className="num-label">{it.label}</div>
          </div>
        );
      })}
    </div>
  );
}
