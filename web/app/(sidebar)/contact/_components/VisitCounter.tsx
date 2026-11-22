"use client";

import { useEffect, useRef, useState } from "react";

/** "48,600+" telemetry counter: counts up from 25,000 once it scrolls into view (old countObserver). */
export default function VisitCounter() {
  const el = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    let started = false;
    let frame = 0;
    const countObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]!.isIntersecting && !started) {
          started = true;
          let c = 25000;
          const target = 48600;
          const step = () => {
            c += Math.floor((target - c) * 0.08) + 95;
            if (c >= target) {
              setCount(target);
            } else {
              setCount(c);
              frame = requestAnimationFrame(step);
            }
          };
          frame = requestAnimationFrame(step);
        }
      },
      { threshold: 0.15 },
    );
    countObserver.observe(node);
    return () => {
      countObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="tracker-num" id="visitCount" ref={el}>
      {count === null ? (
        "48,600+"
      ) : (
        <>
          {count.toLocaleString("en-IN")}
          <span className="suffix">+</span>
        </>
      )}
    </div>
  );
}
