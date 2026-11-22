"use client";

import { useEffect } from "react";

/**
 * Behaviour of the old executive-search.html inline script, minus what the shared pieces cover (cursor, sidebar,
 * .reveal, Razorpay modal, brief builder): pipeline canvas, sector tabs and the auto-advancing carousel.
 * Works on the server-rendered markup (delegated class/style toggling); the carousel dots are appended to the
 * empty #carouselDots container (as the old script did) and removed again on cleanup.
 */
export default function SearchEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const on = (el: Element | Window, type: string, fn: () => void) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    /* PIPELINE CANVAS */
    function drawPipeline() {
      const c = document.getElementById("pipelineCanvas") as HTMLCanvasElement | null;
      if (!c) return;
      const W = c.offsetWidth || 700;
      c.width = W * 2;
      c.height = 220 * 2;
      c.style.width = W + "px";
      c.style.height = "220px";
      const ctx = c.getContext("2d")!;
      ctx.scale(2, 2);
      const H = 220;
      const stages = ["Mapped\n94", "Approached\n58", "Interested\n24", "Screened\n14", "Short-listed\n5", "Placed\n1"];
      const vals = [94, 58, 24, 14, 5, 1];
      const colors = ["#CC2229", "#d94040", "#e07b20", "#c9a84c", "#0d6b5e", "#1a9c8a"];
      const maxV = 94;
      const pad = { t: 20, b: 36, l: 20, r: 20 };
      const cw = W - pad.l - pad.r;
      const segW = cw / stages.length;
      const maxH = H - pad.t - pad.b;
      stages.forEach((s, i) => {
        const bh = Math.max((vals[i] / maxV) * maxH, 6);
        const x = pad.l + i * segW + 4;
        const y = pad.t + maxH - bh;
        const w = segW - 8;
        // Gradient bar
        const grad = ctx.createLinearGradient(x, y, x, y + bh);
        grad.addColorStop(0, colors[i] + "99");
        grad.addColorStop(1, colors[i]);
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, w, bh);
        // Value label inside bar
        if (bh > 30) {
          ctx.fillStyle = "rgba(255,255,255,.9)";
          ctx.font = "bold 13px Libre Baskerville";
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText(String(vals[i]), x + w / 2, y + 8);
        }
        // Stage label
        const lines = s.split("\n");
        ctx.fillStyle = "rgba(255,255,255,.4)";
        ctx.font = "9px Outfit";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(lines[0], x + w / 2, pad.t + maxH + 8);
      });
    }
    const pObs = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          drawPipeline();
          pObs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    const pipeEl = document.querySelector(".pipeline-section");
    if (pipeEl) pObs.observe(pipeEl);
    cleanups.push(() => pObs.disconnect());
    on(window, "resize", drawPipeline);

    /* SECTOR TABS */
    document.querySelectorAll<HTMLElement>(".stab").forEach((tab) => {
      on(tab, "click", () => {
        document.querySelectorAll(".stab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".sector-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById("sec-" + tab.dataset.sec)!.classList.add("active");
      });
    });

    /* CAROUSEL */
    const track = document.getElementById("carouselTrack")!;
    const slides = track.querySelectorAll<HTMLElement>(".carousel-slide");
    const dotsC = document.getElementById("carouselDots")!;
    let cur2 = 0;
    const visC = () => (window.innerWidth > 1024 ? 3 : window.innerWidth > 640 ? 2 : 1);
    function goTo(idx: number) {
      cur2 = Math.max(0, Math.min(idx, slides.length - visC()));
      const sw = slides[0].offsetWidth + 3;
      track.style.transform = "translateX(-" + cur2 * sw + "px)";
      document.querySelectorAll(".cc-dot").forEach((d, i) => d.classList.toggle("active", i === cur2));
    }
    const dots: HTMLElement[] = [];
    for (let i = 0; i < slides.length; i++) {
      const d = document.createElement("button");
      d.className = "cc-dot" + (i === 0 ? " active" : "");
      d.addEventListener("click", () => goTo(i));
      dotsC.appendChild(d);
      dots.push(d);
    }
    cleanups.push(() => dots.forEach((d) => d.remove()));
    on(document.getElementById("prevBtn")!, "click", () => goTo(Math.max(0, cur2 - 1)));
    on(document.getElementById("nextBtn")!, "click", () => goTo(Math.min(slides.length - visC(), cur2 + 1)));
    const tick = () => goTo((cur2 + 1) % (slides.length - visC() + 1));
    let autoC = window.setInterval(tick, 4200);
    on(track.parentElement!, "mouseenter", () => clearInterval(autoC));
    on(track.parentElement!, "mouseleave", () => {
      autoC = window.setInterval(tick, 4200);
    });
    cleanups.push(() => clearInterval(autoC));

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
