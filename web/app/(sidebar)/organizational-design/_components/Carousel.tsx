"use client";

import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";

const TOTAL = 3;

/** Client Impact carousel: track + prev/next buttons, dots, counter, touch swipe (was an inline script). */
export default function Carousel({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchX = useRef(0);

  const slide = (idx: number) => {
    const track = trackRef.current;
    if (!track || !track.parentElement) return;
    track.style.transform = `translateX(-${idx * track.parentElement.offsetWidth}px)`;
  };

  const goTo = (idx: number) => {
    currentRef.current = idx;
    setCurrent(idx);
    slide(idx);
  };

  useEffect(() => {
    const onResize = () => slide(currentRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0]!.clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = touchX.current - e.changedTouches[0]!.clientX;
    if (Math.abs(dx) > 50) goTo(dx > 0 ? (current + 1) % TOTAL : (current - 1 + TOTAL) % TOTAL);
  };

  return (
    <>
      <div className="carousel-track-wrap">
        <div
          className="carousel-track"
          id="carouselTrack"
          ref={trackRef}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {children}
        </div>
        {/* /track */}
      </div>
      <div className="carousel-controls">
        <button className="carousel-btn" id="prevBtn" onClick={() => goTo((current - 1 + TOTAL) % TOTAL)}>
          ←
        </button>{" "}
        <button className="carousel-btn" id="nextBtn" onClick={() => goTo((current + 1) % TOTAL)}>
          →
        </button>
        <div className="carousel-dots">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`cdot${current === i ? " active" : ""}`} data-idx={i} onClick={() => goTo(i)}></div>
          ))}
        </div>
        <div className="carousel-counter">
          <span id="slideNum">{String(current + 1).padStart(2, "0")}</span> / 03
        </div>
      </div>
    </>
  );
}
