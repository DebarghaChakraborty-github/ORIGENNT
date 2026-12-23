"use client";

import { useEffect, useState } from "react";

/*
 * Header of the old founders_circle.html: `.scrolled` after 35px (set on scroll only, as before),
 * mobile menu toggle (☰ / ×, aria-expanded/label), menu closes when a link is clicked.
 */
export default function FcNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 35);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The old link handler reset aria-expanded and the icon but left aria-label as it was.
  const [label, setLabel] = useState("Open navigation");
  const toggle = () => {
    const next = !open;
    setOpen(next);
    setLabel(next ? "Close navigation" : "Open navigation");
  };
  const closeFromLink = () => setOpen(false);

  return (
    <header className={scrolled ? "fc-nav scrolled" : "fc-nav"} id="fcNav">
      <div className="container fc-nav-inner">
        <a aria-label="ORIGENNT home" className="fc-logo" href="/">
          <img
            alt="ORIGENNT — Where Talent Meets Strategy"
            className="fc-logo-negative"
            src="/images/founders-circle/logo-negative.png"
          />
          <img alt="" aria-hidden="true" className="fc-logo-positive" src="/images/founders-circle/logo-positive.png" />
        </a>
        <nav aria-label="Main navigation" className={open ? "fc-nav-links open" : "fc-nav-links"} id="fcNavLinks">
          <a href="#circle" onClick={closeFromLink}>
            The Circle
          </a>
          <a href="#benefits" onClick={closeFromLink}>
            Benefits
          </a>
          <a href="#who-its-for" onClick={closeFromLink}>
            Who it’s for
          </a>
          <a href="#roundtable-format" onClick={closeFromLink}>
            Session format
          </a>
          <a href="#fc-experience" onClick={closeFromLink}>
            The Experience
          </a>
          <a href="#market-context" onClick={closeFromLink}>
            Market context
          </a>
          <a href="#payments" onClick={closeFromLink}>
            {"Membership & Payments"}
          </a>
          <a href="#process" onClick={closeFromLink}>
            How it works
          </a>
          <a href="#faq" onClick={closeFromLink}>
            FAQs
          </a>
        </nav>
        <a className="fc-nav-cta" href="#payments">
          Choose a payment ↗
        </a>{" "}
        <button
          aria-controls="fcNavLinks"
          aria-expanded={open ? "true" : "false"}
          aria-label={label}
          className="fc-menu"
          id="fcMenu"
          onClick={toggle}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
