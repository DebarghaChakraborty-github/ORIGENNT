"use client";

import { createElement, useEffect, useState, type ElementType, type ReactNode } from "react";

type ObserverOptions = {
  /** Elements to watch (default ".reveal", the class the old pages use). */
  selector?: string;
  /** Class added once an element scrolls into view (default "visible"). */
  visibleClass?: string;
  threshold?: number;
  rootMargin?: string;
};

/**
 * Scroll-reveal for ported legacy markup: watches every `.reveal` element on the page and adds
 * `visible` the first time it enters the viewport (the IntersectionObserver snippet repeated in 37
 * old pages). Render it once per page; it renders nothing.
 */
export function RevealObserver({
  selector = ".reveal",
  visibleClass = "visible",
  threshold = 0.12,
  rootMargin,
}: ObserverOptions) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(visibleClass);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin },
    );
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector, visibleClass, threshold, rootMargin]);
  return null;
}

type RevealProps = {
  as?: ElementType;
  className?: string;
  visibleClass?: string;
  threshold?: number;
  children?: ReactNode;
} & Record<string, unknown>;

/** Component form for new markup: <Reveal as="section" className="reveal delay-1">…</Reveal>. */
export function Reveal({
  as = "div",
  className = "reveal",
  visibleClass = "visible",
  threshold = 0.12,
  children,
  ...rest
}: RevealProps) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [el, threshold]);
  return createElement(
    as,
    { ref: setEl, className: `${className}${visible ? ` ${visibleClass}` : ""}`, ...rest },
    children,
  );
}
