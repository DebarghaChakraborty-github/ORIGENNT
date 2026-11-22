"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const U = "https://images.unsplash.com/";
const Q = "?auto=format&fit=crop&w=1400&q=85";

// [photo id, alt, caption label, caption line 1, caption line 2] — same order and text as the old markup.
const slides: [string, string, string, string, string][] = [
  [
    "photo-1521737711867-e3b97375f902",
    "Business professionals collaborating around a table",
    "COLLABORATION",
    "Complementary expertise.",
    "Shared execution.",
  ],
  [
    "photo-1497366754035-f200968a6e72",
    "Contemporary corporate workspace",
    "MARKET DEVELOPMENT",
    "Build access to new",
    "opportunities.",
  ],
  [
    "photo-1516321318423-f06f85e504b3",
    "Professionals collaborating on a digital business project",
    "LONG-TERM VALUE",
    "Structure partnerships",
    "for mutual growth.",
  ],
  [
    "photo-1497366216548-37526070297c",
    "Modern corporate meeting room",
    "CORPORATE STRATEGY",
    "Align capabilities with",
    "commercial priorities.",
  ],
  [
    "photo-1556761175-b413da4baf72",
    "Business team planning a project",
    "JOINT DELIVERY",
    "Turn complementary strengths",
    "into execution.",
  ],
  [
    "photo-1552664730-d307ca884978",
    "Executives discussing strategy around a table",
    "STRATEGIC ALIGNMENT",
    "Create a shared direction",
    "for sustainable growth.",
  ],
  [
    "photo-1524758631624-e2822e304c36",
    "Professional office and collaborative workstations",
    "OPERATIONAL EXCELLENCE",
    "Build delivery models",
    "that scale responsibly.",
  ],
  [
    "photo-1556761175-5973dc0f32e7",
    "Corporate partners in a business discussion",
    "INSTITUTIONAL COLLABORATION",
    "Connect expertise across",
    "organisations and sectors.",
  ],
  [
    "photo-1522071820081-009f0129c71c",
    "Diverse team working together",
    "COMPLEMENTARY CAPABILITIES",
    "Bring specialist capabilities",
    "to a stronger proposition.",
  ],
  [
    "photo-1517245386807-bb43f82c33c4",
    "Professionals reviewing a business plan",
    "BUSINESS DEVELOPMENT",
    "Develop relevant markets",
    "with aligned partners.",
  ],
  [
    "photo-1454165804606-c3d57bc86b40",
    "Business documents and laptop on a desk",
    "COMMERCIAL DISCIPLINE",
    "Define scope, accountability",
    "and value from the outset.",
  ],
  [
    "photo-1521737711867-e3b97375f902",
    "Business partners collaborating in an office",
    "SHARED AMBITION",
    "Build relationships grounded",
    "in mutual value.",
  ],
];

/**
 * Photo slideshow beside the application form (old inline script #11): advances every 2s, dots jump to a
 * slide and restart the timer, pauses on hover / focus inside and while the tab is hidden, and never runs
 * with prefers-reduced-motion.
 */
export default function PartnerSlideshow() {
  const [current, setCurrent] = useState(0);
  const timer = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
  }, []);
  const start = useCallback(() => {
    stop();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && !document.hidden)
      timer.current = window.setInterval(() => setCurrent((c) => (c + 1) % slides.length), 2000);
  }, [stop]);

  useEffect(() => {
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    start();
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, [start, stop]);

  return (
    <div
      className="partner-application-slideshow"
      aria-label="ORIGENNT partnership in practice"
      aria-roledescription="carousel"
      onMouseEnter={stop}
      onMouseLeave={start}
      onFocus={stop}
      onBlur={start}
    >
      {slides.map(([photo, alt, label, line1, line2], i) => (
        <div key={i} className={`partner-slide${i === current ? " is-active" : ""}`} aria-hidden={i !== current}>
          <img src={U + photo + Q} alt={alt} loading={i === 0 ? "eager" : "lazy"} />
          <div className="partner-slide-shade"></div>
          <div className="partner-slide-caption">
            <span>{label}</span>
            <strong>
              {line1}
              <br />
              {line2}
            </strong>
          </div>
        </div>
      ))}
      <div className="partner-slideshow-controls">
        <div className="partner-slide-dots" aria-label="Choose slideshow image">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === current ? "is-active" : ""}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={i === current}
              onClick={() => {
                setCurrent(i);
                start();
              }}
            ></button>
          ))}
        </div>
        <span>ORIGENNT PARTNER PROGRAMME</span>
      </div>
    </div>
  );
}
