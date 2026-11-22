"use client";

import type { CSSProperties, ReactNode } from "react";
import { openRzp } from "./rzp-events";

type Props = {
  className?: string;
  /** old: scrollTo('#advisor') */
  scroll?: string;
  /** old: openRzp(name, amtInt, desc) */
  rzp?: [string, number, string];
  /** old: window.open(url, '_blank') */
  open?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/** The old page's inline-onclick buttons that scroll to a section, open the Razorpay modal or open a link. */
export default function BrButton({ className, scroll, rzp, open, style, children }: Props) {
  return (
    <button
      className={className}
      style={style}
      onClick={() => {
        if (scroll) document.querySelector(scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
        if (rzp) openRzp(rzp[0], rzp[1], rzp[2]);
        if (open) window.open(open, "_blank");
      }}
    >
      {children}
    </button>
  );
}
