"use client";

import { useEffect, useRef, useState } from "react";

/**
 * `<strong data-count="6">6</strong>` of the old #origennt-careers-motion script: counts up from 0
 * (1s, ease-out cubic) the first time 60% of it is visible; shows the target straight away with
 * reduced motion.
 */
export default function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(el);
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setValue(target);
            return;
          }
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / 1000, 1);
            setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }),
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);
  return (
    <strong ref={ref} data-count={target}>
      {value}
    </strong>
  );
}
