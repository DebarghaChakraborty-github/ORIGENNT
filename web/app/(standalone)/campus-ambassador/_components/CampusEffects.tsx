"use client";

import { useEffect } from "react";

/** Port of the old campus-ambassador.html inline script: cursor, scroll reveal, topbar border, smooth anchors. */
export default function CampusEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers: number[] = [];

    // ── CURSOR ──
    const cur = document.getElementById("cursor");
    const ring = document.getElementById("cursorRing");
    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (cur) {
        cur.style.left = mx + "px";
        cur.style.top = my + "px";
      }
    };
    document.addEventListener("mousemove", onMove);
    let raf = 0;
    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring) {
        ring.style.left = rx + "px";
        ring.style.top = ry + "px";
      }
      raf = requestAnimationFrame(animRing);
    };
    animRing();
    cleanups.push(() => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    });

    // ── SCROLL REVEAL ──
    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vis");
            // KPI bar fills
            e.target.querySelectorAll(".kpi-fill").forEach((b) => b.classList.add("go"));
            // Resp items stagger
            e.target.querySelectorAll(".resp-item").forEach((it, i) => {
              timers.push(window.setTimeout(() => it.classList.add("vis"), i * 100));
            });
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal,.reveal-l").forEach((el) => ro.observe(el));
    cleanups.push(() => ro.disconnect());

    // ── TOPBAR SCROLL ──
    const tb = document.querySelector<HTMLElement>(".topbar");
    const onScroll = () => {
      if (tb) tb.style.borderBottomColor = window.scrollY > 60 ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.06)";
    };
    window.addEventListener("scroll", onScroll);
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // ── SMOOTH ANCHOR SCROLL ──
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      const onClick = (e: MouseEvent) => {
        const t = document.querySelector(a.getAttribute("href") ?? "");
        if (t) {
          e.preventDefault();
          t.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
      a.addEventListener("click", onClick);
      cleanups.push(() => a.removeEventListener("click", onClick));
    });

    return () => {
      cleanups.forEach((fn) => fn());
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}
