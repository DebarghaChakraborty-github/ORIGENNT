"use client";

import { useEffect } from "react";

/*
 * Behaviour of the old careers.html that only toggles classes / inline styles on the server-rendered
 * markup: hero slideshow + scroll fade (main inline script, which ran until it crashed — see the
 * report) and the custom cursor (#orx-cursor-js). Same code as the old scripts. Renders nothing.
 */

function useHeroSlideshow() {
  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>(".hero-slide"));
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    const timer = window.setInterval(() => {
      slides[index]?.classList.remove("active");
      index = (index + 1) % slides.length;
      slides[index]?.classList.add("active");
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);
}

/** Hero media/copy fade and lift as the visitor scrolls past it. */
function useHeroVanish() {
  useEffect(() => {
    const media = document.querySelector<HTMLElement>(".hero-slideshow");
    const copy = document.querySelector<HTMLElement>(".hero-copy");
    const tabs = document.querySelector<HTMLElement>(".hero-tabs");
    const cue = document.querySelector<HTMLElement>(".scroll-cue");
    if (!media || !copy || !tabs || !cue) return;
    const update = () => {
      const progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.85)));
      media.style.opacity = String(Math.max(0, 1 - progress * 1.15));
      media.style.transform = `scale(${1.04 + progress * 0.1}) translateY(${progress * -28}px)`;
      copy.style.opacity = String(Math.max(0, 1 - progress * 1.35));
      copy.style.transform = `translateY(${progress * -42}px)`;
      tabs.style.opacity = String(Math.max(0, 1 - progress * 1.5));
      cue.style.opacity = String(Math.max(0, 1 - progress * 2));
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
}

/** Custom cursor (dot, ring, glow, label) for fine pointers. */
function useCursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const root = document.documentElement;
    root.classList.add("orx-cursor-ready");

    const make = (cls: string) => {
      const el = document.createElement("div");
      el.className = cls;
      return el;
    };
    const dot = make("orx-cursor-dot");
    const ring = make("orx-cursor-ring");
    const label = make("orx-cursor-label");
    const glow = make("orx-cursor-glow");
    document.body.append(dot, ring, glow, label);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx,
      ry = my,
      gx = mx,
      gy = my;
    let active = false;
    let frame = 0;
    const TARGETS = "a,button,[data-service],.cap-visual,.hero-tab";

    const render = () => {
      rx += (mx - rx) * 0.24;
      ry += (my - ry) * 0.24;
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      label.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) translateY(${ring.classList.contains("is-cta") ? 0 : 27}px)`;
      glow.style.transform = `translate3d(${gx}px,${gy}px,0) translate(-50%,-50%)`;
      frame = requestAnimationFrame(render);
    };
    const enter = () => {
      active = true;
      ring.classList.remove("is-hidden");
      dot.classList.remove("is-hidden");
    };
    const leave = () => {
      active = false;
      ring.classList.add("is-hidden");
      dot.classList.add("is-hidden");
      label.classList.add("is-hidden");
    };
    const reset = () => {
      ring.classList.remove("is-hover", "is-image", "is-cta", "is-dark");
      dot.classList.remove("is-hover");
      label.classList.remove("is-hidden");
      label.textContent = "";
    };
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
      if (!active) enter();
    };
    const onDown = () => document.body.classList.add("orx-cursor-mousedown");
    const onUp = () => document.body.classList.remove("orx-cursor-mousedown");
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(TARGETS);
      if (!el) return;
      reset();
      ring.classList.add("is-hover");
      dot.classList.add("is-hover");
      if (el.matches(".cap-visual")) {
        ring.classList.remove("is-hover");
        ring.classList.add("is-image");
        label.textContent = "EXPLORE";
      }
      if (el.matches(".cap-cta,.cap-studio-intro a,.primary-button")) {
        ring.classList.remove("is-hover");
        ring.classList.add("is-cta");
        label.textContent = "OPEN";
      }
      if (el.matches(".cap-index-list button,[data-service]")) {
        label.textContent = "SELECT";
        ring.classList.add("is-hover");
      }
      if (el.matches(".hero-tab")) {
        label.textContent = "GO";
        ring.classList.add("is-hover");
      }
    };
    const onOut = (e: MouseEvent) => {
      const from = (e.target as Element | null)?.closest?.(TARGETS);
      const related = e.relatedTarget as Element | null;
      const to = related?.closest ? related.closest(TARGETS) : null;
      if (from && from !== to) reset();
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    render();

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      [dot, ring, glow, label].forEach((el) => el.remove());
      root.classList.remove("orx-cursor-ready");
      document.body.classList.remove("orx-cursor-mousedown");
    };
  }, []);
}

export default function CareersEffects() {
  useHeroSlideshow();
  useHeroVanish();
  useCursor();
  return null;
}
