"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { routes } from "@/lib/routes";

const choices = [
  "Business growth & consulting",
  "Branding & digital presence",
  "Career & professional services",
  "Something else",
];
const slug = (v: string) =>
  v
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Floating "festive offers" concierge from the old homepage. Links to the offers sub-app. */
export default function FestiveWidget() {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string | null>(null);
  const widget = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    (open ? close : trigger).current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (widget.current && !widget.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const selected = chosen ?? choices[0]!;

  return (
    <div id="orx-festive-widget" ref={widget} className={open ? "is-open" : undefined}>
      <section
        id="orx-festive-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="orx-festive-title"
        aria-hidden={!open}
      >
        <div className="orx-festive-panel-head">
          <span className="orx-festive-eyebrow">ORIGENNT · Seasonal desk</span>
          <h2 id="orx-festive-title">Explore festive offers.</h2>
          <p>Tell us what you are looking for. Our team can confirm the current offer, scope and eligibility.</p>
          <button
            ref={close}
            id="orx-festive-close"
            type="button"
            aria-label="Close festive offers"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>
        <div className="orx-festive-panel-body">
          <p className="orx-festive-question">What would you like help with?</p>
          <div className="orx-festive-options" role="group" aria-label="Choose a service area">
            {choices.map((choice, i) => (
              <Fragment key={choice}>
                {i > 0 && " "}
                <button
                  className="orx-festive-option"
                  type="button"
                  data-offer-choice={choice}
                  aria-pressed={choice === selected}
                  onClick={() => setChosen(choice)}
                >
                  <span>{choice}</span>
                  <span>↗</span>
                </button>
              </Fragment>
            ))}
          </div>
          <p id="orx-festive-selection" aria-live="polite">
            {`Selected: ${selected}`}
          </p>
          {/* The old page links the plain offers URL until a choice is made. */}
          <a
            id="orx-festive-whatsapp"
            className="orx-festive-cta"
            href={chosen ? `${routes.offers}?interest=${encodeURIComponent(slug(chosen))}` : routes.offers}
            aria-label={chosen ? `Explore festive offers for ${chosen}` : undefined}
          >
            Explore festive offers <span aria-hidden="true">↗</span>
          </a>
          <p className="orx-festive-fineprint">
            Offers, pricing and availability are confirmed by the ORIGENNT team. No discount is implied until confirmed.
          </p>
        </div>
      </section>
      <button
        ref={trigger}
        id="orx-festive-trigger"
        type="button"
        aria-expanded={open}
        aria-controls="orx-festive-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="orx-festive-icon" aria-hidden="true">
          ✦
        </span>{" "}
        <span className="orx-festive-trigger-copy">
          <strong>Check festive offers</strong>
          <small>Find the right offer for you</small>
        </span>
      </button>
    </div>
  );
}
