"use client";

import { useEffect } from "react";

/*
 * Page-wide behaviour of the old index.html that only toggles classes / inline styles on the
 * server-rendered markup (no content changes): hero slideshow + scroll fade, active hero tab,
 * photo-frame motion in the visual spine, and the custom cursor. Renders nothing.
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

/** Highlights the hero tab of the section currently in the middle of the viewport. */
function useActiveHeroTab() {
  useEffect(() => {
    const tabMap: Record<string, number> = { services: 0, pillars: 1, dashboard: 2, ecosystem: 3, approach: 4 };
    const tabs = Array.from(document.querySelectorAll(".hero-tab"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = tabMap[entry.target.id];
          if (typeof index !== "number") continue;
          tabs.forEach((tab, i) => tab.classList.toggle("active", i === index));
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 },
    );
    Object.keys(tabMap).forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
}

/** Visual spine: frames get `in-view`, photos follow the pointer slightly, and --story-progress tracks scroll. */
function useVisualSpine() {
  useEffect(() => {
    const spine = document.querySelector<HTMLElement>("#visual-story");
    if (!spine) return;
    const frames = Array.from(spine.querySelectorAll<HTMLElement>(".photo-frame"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
      { threshold: 0.18 },
    );
    const cleanups: (() => void)[] = [];
    frames.forEach((frame) => {
      observer.observe(frame);
      const img = frame.querySelector("img");
      if (!img) return;
      const move = (ev: PointerEvent) => {
        if (window.innerWidth < 850) return;
        const r = frame.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        img.style.transform = `scale(1.045) translate(${x * 7}px,${y * 5}px)`;
      };
      const leave = () => (img.style.transform = "");
      frame.addEventListener("pointermove", move);
      frame.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        frame.removeEventListener("pointermove", move);
        frame.removeEventListener("pointerleave", leave);
      });
    });
    const line = document.querySelector<HTMLElement>(".visual-spine");
    const tick = () => {
      if (!line) return;
      const r = line.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height + window.innerHeight)));
      line.style.setProperty("--story-progress", progress.toFixed(3));
    };
    window.addEventListener("scroll", tick, { passive: true });
    tick();
    return () => {
      observer.disconnect();
      cleanups.forEach((c) => c());
      window.removeEventListener("scroll", tick);
    };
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

export default function HomeEffects() {
  useHeroSlideshow();
  useHeroVanish();
  useActiveHeroTab();
  useVisualSpine();
  useCursor();
  return null;
}
