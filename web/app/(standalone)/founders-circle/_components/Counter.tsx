"use client";

import { useEffect, useRef } from "react";

/*
 * One "rolling figure" of the old fc-motion-plus-script. The old script wrapped leading numbers
 * (perk / audience / format / orbit indexes, STEP nn, the session capacity and the two prices) in
 * `span.fc-counter` at runtime; here the span is rendered up front with the same classes, data
 * attributes, aria-label and initial text, and this component runs the old count-up when it enters
 * the viewport (threshold .35, rootMargin 0 0 -8% 0). The component never re-renders, so the effect
 * owns the span's text/children exactly like the old script did.
 */

const formatIN = (value: number) => Math.round(value).toLocaleString("en-IN");

type Props = { target: number; pad?: number; duration?: number; className?: string };

function renderPriceDigits(node: HTMLElement, value: number, animate = true) {
  const text = formatIN(value);
  const chars = [...node.children] as HTMLElement[];
  if (chars.length !== text.length) {
    node.replaceChildren();
    for (const ch of text) {
      const span = document.createElement("span");
      span.className = /\d/.test(ch) ? "fc-price-digit" : "fc-price-punctuation";
      span.textContent = ch;
      span.setAttribute("aria-hidden", "true");
      node.appendChild(span);
    }
    return;
  }
  [...text].forEach((ch, i) => {
    const digit = chars[i];
    if (digit.textContent === ch) return;
    digit.classList.remove("is-flipping");
    digit.textContent = ch;
    if (animate && digit.classList.contains("fc-price-digit")) {
      void digit.offsetWidth; // reflow restarts the flip
      digit.classList.add("is-flipping");
    }
  });
}

function runPriceReveal(node: HTMLElement, target: number, reduce: boolean, alive: () => boolean) {
  if (node.dataset.fcStarted === "true") return;
  node.dataset.fcStarted = "true";
  node.setAttribute("aria-label", formatIN(target));
  node.classList.add("fc-price-started");
  if (reduce) {
    renderPriceDigits(node, target, false);
    node.classList.add("fc-counter-landed");
    return;
  }
  const multiplier = target >= 10000 ? 1.27 + Math.random() * 0.13 : 1.35 + Math.random() * 0.2;
  let start = Math.round((target * multiplier) / 100) * 100;
  if (start <= target) start = target + 100;
  renderPriceDigits(node, start, false);
  node.classList.add("fc-counter-running");
  const duration = 3050;
  const began = performance.now();
  let lastRendered = -1;
  function tick(now: number) {
    if (!alive()) return;
    const p = Math.min(1, (now - began) / duration);
    const progress = p < 0.65 ? (p / 0.65) * 0.72 : 0.72 + 0.28 * (1 - Math.pow(1 - (p - 0.65) / 0.35, 2.1));
    const value = p >= 1 ? target : Math.max(target, Math.round(start - (start - target) * progress));
    if (value !== lastRendered) {
      renderPriceDigits(node, value, true);
      lastRendered = value;
    }
    if (p < 1) {
      const delay = p < 0.65 ? 35 + Math.random() * 17 : 76 + Math.random() * 36;
      window.setTimeout(() => requestAnimationFrame(tick), delay);
    } else {
      renderPriceDigits(node, target, true);
      node.classList.remove("fc-counter-running");
      node.classList.add("fc-counter-landed");
    }
  }
  requestAnimationFrame(tick);
}

function runCounter(node: HTMLElement, reduce: boolean, alive: () => boolean) {
  if (node.dataset.fcStarted === "true") return;
  const target = Number(node.dataset.target || 0);
  const pad = Number(node.dataset.pad || 0);
  if (node.classList.contains("fc-price-counter")) {
    runPriceReveal(node, target, reduce, alive);
    return;
  }
  node.dataset.fcStarted = "true";
  const duration = reduce ? 0 : Number(node.dataset.duration || 1150);
  const render = (n: number) => (pad ? String(Math.round(n)).padStart(pad, "0") : formatIN(n));
  node.classList.add("fc-counter-running");
  node.textContent = render(0);
  if (duration === 0) {
    node.textContent = render(target);
    node.classList.remove("fc-counter-running");
    return;
  }
  const start = performance.now();
  function tick(now: number) {
    if (!alive()) return;
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3.5);
    node.textContent = render(target * eased);
    if (p < 1) requestAnimationFrame(tick);
    else {
      node.textContent = render(target);
      node.classList.remove("fc-counter-running");
      node.classList.add("fc-counter-landed");
    }
  }
  requestAnimationFrame(tick);
}

export default function Counter({ target, pad = 0, duration = 1150, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let mounted = true;
    const alive = () => mounted;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && !reduce) {
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            runCounter(entry.target as HTMLElement, reduce, alive);
            observer?.unobserve(entry.target);
          }),
        { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(node);
    } else {
      runCounter(node, reduce, alive);
    }
    return () => {
      mounted = false;
      observer?.disconnect();
    };
  }, []);

  return (
    <span
      ref={ref}
      className={`fc-counter ${className}`.trim()}
      data-target={String(target)}
      data-pad={String(pad)}
      data-duration={String(duration)}
      aria-label={formatIN(target)}
    >
      {pad ? String(target).padStart(pad, "0") : formatIN(target)}
    </span>
  );
}
