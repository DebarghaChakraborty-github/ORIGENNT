"use client";

import type { ReactNode } from "react";
import { OPEN_PAYMENT_EVENT } from "./AuditApp";

type Props = {
  as?: "button" | "a";
  href?: string;
  className?: string;
  /** id of the element to smooth-scroll to (old: document.getElementById(id).scrollIntoView({behavior:'smooth'})) */
  scrollTo?: string;
  /** old: openPaymentModal() */
  openPayment?: boolean;
  /** old: onclick="…;return false;" */
  preventDefault?: boolean;
  children?: ReactNode;
};

/** The old page's inline onclick buttons: scroll to a section, or open the payment modal. */
export default function AuditButton({
  as = "button",
  href,
  className,
  scrollTo,
  openPayment,
  preventDefault,
  children,
}: Props) {
  const onClick = () => {
    if (scrollTo) document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth" });
    if (openPayment) window.dispatchEvent(new Event(OPEN_PAYMENT_EVENT));
  };
  if (as === "a") {
    return (
      <a
        href={href}
        className={className}
        onClick={(e) => {
          if (preventDefault) e.preventDefault();
          onClick();
        }}
      >
        {children}
      </a>
    );
  }
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}
