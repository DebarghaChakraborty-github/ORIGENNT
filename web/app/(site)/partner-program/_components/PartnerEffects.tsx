"use client";

import { useEffect } from "react";

/*
 * Class/style-only behaviour of the old origennt_partner_program.html that still ran on the deployed page.
 * Renders nothing.
 *
 * The old page also carried a copy of the homepage's main script (hero slideshow @5s, hero vanish, profile
 * picker, service explorer, solution finder, system map, reveal, search, Escape key, WhatsApp/social links).
 * That script threw at `closeMenu.addEventListener` (the page has no #mobileMenu), so none of it after the
 * menu code ever ran — and the elements it targets (except the hero) do not exist on this page. It is not
 * ported, so the hero behaves as deployed: no 5s homepage slideshow and no scroll fade.
 * The homepage "connected experience", ecosystem, readiness-lens and launchpad scripts exit early here
 * (their root elements are missing), so they are not ported either.
 */

/** Hero slideshow + matching hero tab, every 7s (old inline script #10; no reduced-motion check there). */
function useHeroSlides() {
  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>(".partner-page .hero-slide"));
    const tabs = Array.from(document.querySelectorAll<HTMLElement>(".partner-page .hero-tab"));
    if (slides.length < 2) return;
    let index = 0;
    const timer = window.setInterval(() => {
      slides[index].classList.remove("active");
      tabs[index]?.classList.remove("active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("active");
      tabs[index]?.classList.add("active");
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);
}

/** Custom cursor (dot, ring, glow, label) for fine pointers (old inline script #8, same as the homepage). */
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

export default function PartnerEffects() {
  useHeroSlides();
  useCursor();
  return null;
}
