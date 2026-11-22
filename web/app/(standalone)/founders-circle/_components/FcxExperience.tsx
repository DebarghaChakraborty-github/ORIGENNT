"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Counter from "./Counter";

/*
 * "The Circle, in motion" (old activateFcx): the 4 controls + 4 orbit nodes share one active index;
 * the title/copy fade out, swap after 140 ms (0 with reduced motion) and fade back in; the caption
 * counter shows "0n / 04". Nodes get a saturate() filter on hover with a fine pointer.
 */

const items = [
  {
    title: "Perspective",
    copy: "Step outside your own operating context. A considered question from another leader can help you see the same challenge differently.",
  },
  {
    title: "Connection",
    copy: "Build relationships around shared business context—not just exchanged contact details. The small-group format gives useful conversations room to develop.",
  },
  {
    title: "Clarity",
    copy: "Bring a real decision, obstacle or growth question. Listening to different approaches can help you test assumptions and define the next useful question.",
  },
  {
    title: "Momentum",
    copy: "Leave with ideas and relationships worth following up. The Circle is designed to help a strong conversation continue beyond the room.",
  },
];

const nodes = [
  { label: "Perspective", icon: "◎" },
  { label: "Connection", icon: "⌘" },
  { label: "Clarity", icon: "◈" },
  { label: "Momentum", icon: "↗" },
];

export default function FcxExperience() {
  const [active, setActive] = useState(0);
  // Text shown (initially the server-rendered "Perspective"; caption starts at 01 / 04).
  const [shown, setShown] = useState<{ index: number; caption: string }>({ index: 0, caption: "01 / 04" });
  const [fading, setFading] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const motion = useRef({ reduce: false, fine: false });

  useEffect(() => {
    motion.current = {
      reduce: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      fine: window.matchMedia("(hover:hover) and (pointer:fine)").matches,
    };
    return () => window.clearTimeout(timer.current);
  }, []);

  function activate(index: number) {
    if (!items[index]) return;
    setActive(index);
    setFading(true);
    timer.current = window.setTimeout(
      () => {
        setShown({ index, caption: String(index + 1).padStart(2, "0") + " / 04" });
        setFading(false);
      },
      motion.current.reduce ? 0 : 140,
    );
  }

  // Before the first click the old script had set no inline styles at all.
  const [touched, setTouched] = useState(false);
  const textStyle: CSSProperties | undefined = touched
    ? { opacity: fading ? "0" : "1", transform: fading ? "translateY(5px)" : "translateY(0)" }
    : undefined;
  const onClick = (index: number) => () => {
    setTouched(true);
    activate(index);
  };
  const onEnter = (e: PointerEvent<HTMLButtonElement>) => {
    if (motion.current.fine && !motion.current.reduce) e.currentTarget.style.filter = "saturate(1.12)";
  };
  const onLeave = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.filter = "";
  };

  return (
    <div className="fcx-layout">
      <div className="fcx-copy">
        <div className="fcx-overline">
          <span className="fcx-live-dot"></span> INTERACTIVE EXPERIENCE
        </div>
        <h3 id="fcx-active-title" style={textStyle}>
          {items[shown.index].title}
        </h3>
        <p aria-live="polite" id="fcx-active-copy" style={textStyle}>
          {items[shown.index].copy}
        </p>
        <div aria-label="Explore the Circle benefits" className="fcx-controls" role="group">
          {nodes.map((n, i) => (
            <Fragment key={n.label}>
              {i > 0 && " "}
              <button
                aria-pressed={active === i ? "true" : "false"}
                className={active === i ? "fcx-control is-active" : "fcx-control"}
                data-fcx={String(i)}
                type="button"
                onClick={onClick(i)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <strong>{n.label}</strong>
                <i>↗</i>
              </button>
            </Fragment>
          ))}
        </div>
        <a className="fc-button fcx-cta" href="#payments">
          Explore membership <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div aria-label="Interactive animated network of four Founders’ Circle benefits" className="fcx-visual">
        <div className="fcx-grid"></div>
        <div className="fcx-orbit fcx-orbit-outer"></div>
        <div className="fcx-orbit fcx-orbit-inner"></div>
        <svg aria-hidden="true" className="fcx-lines" viewBox="0 0 600 600">
          <defs>
            <linearGradient id="fcxLineGradient" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#c91425" stopOpacity=".65"></stop>
              <stop offset="1" stopColor="#111" stopOpacity=".12"></stop>
            </linearGradient>
          </defs>
          <path
            d="M300 300 L300 88 M300 300 L512 300 M300 300 L300 512 M300 300 L88 300"
            fill="none"
            stroke="url(#fcxLineGradient)"
            strokeDasharray="5 7"
            strokeWidth="1.5"
          ></path>
          <circle cx="300" cy="300" fill="none" r="144" stroke="#111" strokeOpacity=".12" strokeWidth="1"></circle>
          <circle
            cx="300"
            cy="300"
            fill="none"
            r="214"
            stroke="#c91425"
            strokeDasharray="2 9"
            strokeOpacity=".20"
            strokeWidth="1"
          ></circle>
        </svg>
        <div className="fcx-center">
          <span className="fcx-center-mark">FC</span>
          <strong>
            FOUNDERS’
            <br />
            CIRCLE
          </strong>
          <small>BETTER, TOGETHER</small>
          <span className="fcx-center-pulse"></span>
        </div>
        {nodes.map((n, i) => (
          <Fragment key={n.label}>
            {i > 0 && " "}
            <button
              aria-label={`Explore ${n.label}`}
              aria-pressed={active === i ? "true" : "false"}
              className={`fcx-node fcx-node-${i}${active === i ? " is-active" : ""}`}
              data-fcx={String(i)}
              type="button"
              onClick={onClick(i)}
              onPointerEnter={onEnter}
              onPointerLeave={onLeave}
            >
              <span className="fcx-node-index" data-fc-counter-prepared="true">
                <Counter target={i + 1} pad={2} duration={700} className="fc-index-counter" />
              </span>
              <span className="fcx-node-label">{n.label}</span>
              <span className="fcx-node-icon">{n.icon}</span>
            </button>
          </Fragment>
        ))}
        <div className="fcx-satellite fcx-satellite-a">
          HONEST
          <br />
          DISCUSSION
        </div>
        <div className="fcx-satellite fcx-satellite-b">
          SHARED
          <br />
          EXPERIENCE
        </div>
        <div className="fcx-visual-caption">
          <span>{shown.caption}</span>
          <span>SELECT A NODE TO EXPLORE</span>
        </div>
      </div>
    </div>
  );
}
