"use client";

import { useEffect } from "react";

/**
 * Old growth.html script minus cursor / sidebar / reveal (SidebarShell + RevealObserver) and the RZP, calculator
 * and CTA pieces (own components). Delegated DOM effects: progress bars, the canvas growth chart, smooth scroll.
 */
export default function GrowthEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    /* BARS */
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target
              .querySelectorAll(".dc-bar-fill,.bar-fill")
              .forEach((f, i) => later(() => f.classList.add("go"), i * 120));
            e.target.querySelectorAll(".di-bar-inner").forEach((b, i) => later(() => b.classList.add("go"), i * 180));
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".calc-sec,.data-sec").forEach((el) => bObs.observe(el));
    cleanups.push(() => bObs.disconnect());

    /* GROWTH CHART (canvas) */
    const canvas = document.getElementById("growthChart") as HTMLCanvasElement | null;
    if (canvas) {
      const draw = () => {
        const W = canvas.offsetWidth,
          H = 200;
        canvas.width = W * 2;
        canvas.height = H * 2;
        canvas.style.width = W + "px";
        canvas.style.height = H + "px";
        const ctx = canvas.getContext("2d")!;
        ctx.scale(2, 2);
        const pad = { t: 16, r: 16, b: 32, l: 44 };
        const cw = W - pad.l - pad.r,
          ch = H - pad.t - pad.b;
        const months = ["M0", "M1", "M2", "M3", "M4", "M5", "M6"];
        const effort = [100, 108, 104, 115, 110, 118, 122];
        const system = [100, 115, 143, 186, 236, 293, 357];
        const max = 380;
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i <= 4; i++) {
          const y = pad.t + ch - (i / 4) * ch;
          ctx.strokeStyle = "rgba(255,255,255,.06)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pad.l, y);
          ctx.lineTo(pad.l + cw, y);
          ctx.stroke();
          ctx.fillStyle = "rgba(255,255,255,.25)";
          ctx.font = "9px Outfit";
          ctx.textAlign = "right";
          ctx.fillText(String(Math.round((i / 4) * max)), pad.l - 4, y + 3);
        }
        const drawLine = (data: number[], color: string, fill: string) => {
          const px = (i: number) => pad.l + (i / (months.length - 1)) * cw;
          const py = (v: number) => pad.t + ch - (v / max) * ch;
          if (fill) {
            const g = ctx.createLinearGradient(0, pad.t, 0, pad.t + ch);
            g.addColorStop(0, fill);
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            data.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
            ctx.lineTo(pad.l + cw, pad.t + ch);
            ctx.lineTo(pad.l, pad.t + ch);
            ctx.closePath();
            ctx.fill();
          }
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.5;
          ctx.lineJoin = "round";
          ctx.setLineDash([]);
          ctx.beginPath();
          data.forEach((v, i) => (i === 0 ? ctx.moveTo(px(i), py(v)) : ctx.lineTo(px(i), py(v))));
          ctx.stroke();
          data.forEach((v, i) => {
            ctx.beginPath();
            ctx.arc(px(i), py(v), 3, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
          });
        };
        drawLine(effort, "rgba(204,34,41,.6)", "rgba(204,34,41,.08)");
        drawLine(system, "#0d6b5e", "rgba(13,107,94,.1)");
        months.forEach((m, i) => {
          const x = pad.l + (i / (months.length - 1)) * cw;
          ctx.fillStyle = "rgba(255,255,255,.25)";
          ctx.font = "9px Outfit";
          ctx.textAlign = "center";
          ctx.fillText(m, x, pad.t + ch + 16);
        });
      };
      draw();
      window.addEventListener("resize", draw);
      cleanups.push(() => window.removeEventListener("resize", draw));
    }

    /* SMOOTH SCROLL (old code threw on href="#" because querySelector("#") is invalid; here it just falls through) */
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      const onClick = (e: Event) => {
        let t: Element | null = null;
        try {
          t = document.querySelector(a.getAttribute("href")!);
        } catch {
          t = null;
        }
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
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return null;
}
