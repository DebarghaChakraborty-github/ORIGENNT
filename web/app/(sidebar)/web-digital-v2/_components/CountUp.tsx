"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * .stat-num[data-count] of web_digital_v2.html: counts from 0 to `end` (step max(1, floor(end/40)) every
 * 28 ms) the first time its .reveal parent enters the viewport — same observer options as the old reveal
 * script (threshold 0.12, rootMargin 0px 0px -30px 0px).
 */
export default function CountUp({ end, suffix }: { end: number; suffix: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const target = ref.current?.closest(".reveal,.reveal-left,.reveal-right,.reveal-scale");
    if (!target) return;
    let timer = 0;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        obs.disconnect();
        let c = 0;
        const step = Math.max(1, Math.floor(end / 40));
        timer = window.setInterval(() => {
          c = Math.min(c + step, end);
          setCur(c);
          if (c >= end) clearInterval(timer);
        }, 28);
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );
    obs.observe(target);
    return () => {
      obs.disconnect();
      clearInterval(timer);
    };
  }, [end]);
  return (
    <div className="stat-num" data-count={end} ref={ref}>
      {cur}
      {suffix}
    </div>
  );
}
