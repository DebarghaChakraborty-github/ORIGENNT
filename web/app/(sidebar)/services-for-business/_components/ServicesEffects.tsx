"use client";

import { useEffect } from "react";

/*
 * Old inline script parts not covered by shared components: analytics bar fills, analytics tabs and the
 * canvas attrition chart. (Cursor/hamburger/overlay → SidebarShell, reveal → RevealObserver, modals/add-ons →
 * ServicesModals.) Delegated DOM effects on static markup.
 */
export default function ServicesEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers: number[] = [];

    function setupCanvas(id: string, h: number) {
      const c = document.getElementById(id) as HTMLCanvasElement | null;
      if (!c) return null;
      const W = c.offsetWidth || 600;
      c.width = W * 2;
      c.height = h * 2;
      c.style.width = W + "px";
      c.style.height = h + "px";
      const ctx = c.getContext("2d");
      if (!ctx) return null;
      ctx.scale(2, 2);
      return { ctx, W, H: h };
    }

    function drawAttritionChart() {
      const s = setupCanvas("attritionChart", 220);
      if (!s) return;
      const { ctx, W, H } = s;
      const pad = { t: 20, r: 20, b: 36, l: 44 };
      const cw = W - pad.l - pad.r,
        ch = H - pad.t - pad.b;
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const before = [2.2, 2.4, 2.1, 2.0, 2.3, 2.1, 2.2, 2.0, 1.9, 2.2, 2.1, 2.3];
      const after = [null, null, null, null, null, null, 2.2, 1.9, 1.6, 1.3, 1.0, 0.8];
      const max = 3;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i <= 4; i++) {
        const y = pad.t + ch - (i / 4) * ch;
        ctx.strokeStyle = "rgba(255,255,255,.06)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad.l, y);
        ctx.lineTo(pad.l + cw, y);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.3)";
        ctx.font = "10px Outfit";
        ctx.textAlign = "right";
        ctx.fillText(((i / 4) * max).toFixed(1) + "%", pad.l - 6, y + 4);
      }
      function drawLine(data: (number | null)[], color: string, dash: boolean) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        if (dash) ctx.setLineDash([5, 4]);
        else ctx.setLineDash([]);
        ctx.beginPath();
        let started = false;
        data.forEach((v, i) => {
          if (v === null) return;
          const x = pad.l + (i / (months.length - 1)) * cw;
          const y = pad.t + ch - (v / max) * ch;
          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ch);
      grad.addColorStop(0, "rgba(204,34,41,.12)");
      grad.addColorStop(1, "rgba(204,34,41,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      before.forEach((v, i) => {
        const x = pad.l + (i / (months.length - 1)) * cw;
        const y = pad.t + ch - (v / max) * ch;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(pad.l + cw, pad.t + ch);
      ctx.lineTo(pad.l, pad.t + ch);
      ctx.closePath();
      ctx.fill();
      drawLine(before, "#CC2229", false);
      drawLine(after, "#0d6b5e", false);
      before.forEach((v, i) => {
        const x = pad.l + (i / (months.length - 1)) * cw;
        const y = pad.t + ch - (v / max) * ch;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#CC2229";
        ctx.fill();
      });
      after.forEach((v, i) => {
        if (v === null) return;
        const x = pad.l + (i / (months.length - 1)) * cw;
        const y = pad.t + ch - (v / max) * ch;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#0d6b5e";
        ctx.fill();
      });
      months.forEach((m, i) => {
        const x = pad.l + (i / (months.length - 1)) * cw;
        ctx.fillStyle = "rgba(255,255,255,.28)";
        ctx.font = "9px Outfit";
        ctx.textAlign = "center";
        ctx.fillText(m, x, pad.t + ch + 18);
      });
    }

    // BAR FILLS
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".dc-bar-fill").forEach((f, i) => {
              timers.push(window.setTimeout(() => f.classList.add("go"), i * 100));
            });
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".analytics-section").forEach((el) => bObs.observe(el));
    cleanups.push(() => bObs.disconnect());

    // ANALYTICS TABS
    document.querySelectorAll<HTMLElement>(".atab").forEach((tab) => {
      const h = () => {
        document.querySelectorAll(".atab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".analytics-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById("panel-" + tab.dataset.panel)?.classList.add("active");
        if (tab.dataset.panel === "workforce") drawAttritionChart();
      };
      tab.addEventListener("click", h);
      cleanups.push(() => tab.removeEventListener("click", h));
    });

    // ATTRITION CHART
    const chartObs = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          drawAttritionChart();
          chartObs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    const analyticsSection = document.querySelector(".analytics-section");
    if (analyticsSection) chartObs.observe(analyticsSection);
    cleanups.push(() => chartObs.disconnect());
    const onResize = () => {
      if (document.getElementById("panel-workforce")?.classList.contains("active")) drawAttritionChart();
    };
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));

    return () => {
      cleanups.forEach((c) => c());
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return null;
}
