"use client";

import { useEffect } from "react";
import {
  $,
  $input,
  fmtINR,
  setupBarFills,
  setupCarousel,
  setupCommerce,
} from "@/app/(sidebar)/_shared/hrServicePageCommon";

/*
 * Port of the old hr-analytics.html inline script (everything beyond cursor/sidebar/reveal, which the shared
 * pieces cover): bar fills, chart tabs + canvas charts, attrition estimator, carousel, add-on calculator and
 * the Razorpay modal. The markup is static server-rendered HTML with the same ids/classes as the old page,
 * so this is a delegated effects component (see the porting brief); React never re-renders those nodes.
 */

type Ctx = CanvasRenderingContext2D;

function setupCanvas(id: string, h: number) {
  const c = document.getElementById(id) as HTMLCanvasElement | null;
  if (!c) return null;
  const W = c.offsetWidth || 500;
  c.width = W * 2;
  c.height = h * 2;
  c.style.width = W + "px";
  c.style.height = h + "px";
  const ctx = c.getContext("2d")!;
  ctx.scale(2, 2);
  return { ctx, W, H: h };
}

function drawAttrition() {
  const s = setupCanvas("attritionChart", 280);
  if (!s) return;
  const { ctx, W, H } = s;
  const pad = { t: 20, r: 20, b: 36, l: 44 };
  const cw = W - pad.l - pad.r,
    ch = H - pad.t - pad.b;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const yours = [2.1, 2.4, 2.0, 1.9, 2.3, 1.8, 1.7, 1.5, 1.3, 1.1, 0.9, 0.8];
  const bench = [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5];
  const post = [null, null, null, null, null, null, 1.7, 1.5, 1.3, 1.1, 0.9, 0.8];
  const max = 3;
  ctx.clearRect(0, 0, W, H);
  // Grid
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
  // Lines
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
  // Area
  const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ch);
  grad.addColorStop(0, "rgba(204,34,41,.15)");
  grad.addColorStop(1, "rgba(204,34,41,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  yours.forEach((v, i) => {
    const x = pad.l + (i / (months.length - 1)) * cw;
    const y = pad.t + ch - (v / max) * ch;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(pad.l + cw, pad.t + ch);
  ctx.lineTo(pad.l, pad.t + ch);
  ctx.closePath();
  ctx.fill();
  drawLine(yours, "#CC2229", false);
  drawLine(bench, "#0d6b5e", true);
  drawLine(post, "#c9a84c", false);
  // Dots
  yours.forEach((v, i) => {
    const x = pad.l + (i / (months.length - 1)) * cw;
    const y = pad.t + ch - (v / max) * ch;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#CC2229";
    ctx.fill();
  });
  // X labels
  months.forEach((m, i) => {
    const x = pad.l + (i / (months.length - 1)) * cw;
    ctx.fillStyle = "rgba(255,255,255,.28)";
    ctx.font = "9px Outfit";
    ctx.textAlign = "center";
    ctx.fillText(m, x, pad.t + ch + 18);
  });
}

function drawFunnel() {
  const s = setupCanvas("funnelChart", 300);
  if (!s) return;
  const { ctx, W, H } = s;
  const stages = ["Applied", "Screened", "Interviewed", "Offered", "Accepted", "Joined"];
  const vals = [1000, 680, 279, 78, 48, 41];
  const colors = ["#CC2229", "#e05040", "#e07b20", "#c9a84c", "#0d6b5e", "#1a9c8a"];
  const pad = { t: 20, r: 100, b: 36, l: 90 };
  const cw = W - pad.l - pad.r,
    ch = H - pad.t - pad.b;
  const barH = (ch - 5 * (stages.length - 1)) / stages.length;
  ctx.clearRect(0, 0, W, H);
  stages.forEach((label, i) => {
    const w = (vals[i] / vals[0]) * cw;
    const y = pad.t + i * (barH + 5);
    ctx.fillStyle = colors[i];
    ctx.fillRect(pad.l, y, w, barH);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.font = "10px Outfit";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(label, pad.l - 8, y + barH / 2);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ctx.textAlign = "left";
    ctx.fillText(vals[i].toLocaleString("en-IN"), pad.l + w + 8, y + barH / 2);
  });
}

function drawPie(id: string, data: number[], colors: string[]) {
  const c = document.getElementById(id) as HTMLCanvasElement | null;
  if (!c) return;
  const size = Math.min(c.offsetWidth, 200);
  c.width = size * 2;
  c.height = size * 2;
  c.style.width = size + "px";
  c.style.height = size + "px";
  const ctx: Ctx = c.getContext("2d")!;
  ctx.scale(2, 2);
  const cx = size / 2,
    cy = size / 2,
    r = size / 2 - 8;
  let start = -Math.PI / 2;
  const total = data.reduce((a, b) => a + b, 0);
  data.forEach((v, i) => {
    const angle = (v / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + angle);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
    start += angle;
  });
  // Center hole
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(13,13,13,.9)";
  ctx.fill();
}

function drawDept() {
  const s = setupCanvas("deptChart", 300);
  if (!s) return;
  const { ctx, W, H } = s;
  const depts = ["Sales", "Operations", "Finance", "HR", "Technology", "Customer Care"];
  const prod = [82, 71, 88, 65, 91, 58];
  const risk = [42, 31, 18, 55, 22, 68];
  const pad = { t: 20, r: 20, b: 36, l: 110 };
  const cw = W - pad.l - pad.r,
    ch = H - pad.t - pad.b;
  const barH = (ch - 5 * (depts.length - 1)) / depts.length;
  ctx.clearRect(0, 0, W, H);
  // Grid
  for (let i = 0; i <= 4; i++) {
    const x = pad.l + (i / 4) * cw;
    ctx.strokeStyle = "rgba(255,255,255,.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, pad.t);
    ctx.lineTo(x, pad.t + ch);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.25)";
    ctx.font = "9px Outfit";
    ctx.textAlign = "center";
    ctx.fillText(i * 25 + "%", x, pad.t + ch + 16);
  }
  depts.forEach((d, i) => {
    const y = pad.t + i * (barH + 5);
    const half = barH / 2 - 1;
    // Prod bar
    ctx.fillStyle = "#0d6b5e";
    ctx.fillRect(pad.l, y, (prod[i] / 100) * cw, half);
    // Risk bar
    ctx.fillStyle = "#CC2229";
    ctx.fillRect(pad.l, y + half + 2, (risk[i] / 100) * cw, half);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.font = "10px Outfit";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(d, pad.l - 8, y + barH / 2);
  });
}

const COMP_PIE = [
  [34, 42, 24],
  ["#CC2229", "#0d6b5e", "#c9a84c"],
] as const;
const COST_PIE = [
  [50, 28, 14, 8],
  ["#CC2229", "#e07b20", "#0d6b5e", "#c9a84c"],
] as const;

function drawPies() {
  drawPie("compensationPie", [...COMP_PIE[0]], [...COMP_PIE[1]]);
  drawPie("costPie", [...COST_PIE[0]], [...COST_PIE[1]]);
}

function renderActiveChart(name: string) {
  if (name === "attrition") drawAttrition();
  if (name === "funnel") drawFunnel();
  if (name === "compensation") drawPies();
  if (name === "department") drawDept();
}

function calcAttrition() {
  const emp = +$input("sliderEmp").value;
  const rate = +$input("sliderAttr").value / 100;
  const sal = +$input("sliderSal").value * 100000;
  $("empCount")!.textContent = String(emp);
  $("attrRate")!.textContent = Math.round(rate * 100) + "%";
  $("avgSal")!.textContent = "₹" + $input("sliderSal").value + "L";

  const leavers = Math.round(emp * rate);
  const recruit = leavers * (sal * 0.15);
  const prod = leavers * (sal * 0.33);
  const train = leavers * (sal * 0.1);
  const mgr = leavers * (sal * 0.08);
  const know = leavers * (sal * 0.06);
  const total = recruit + prod + train + mgr + know;

  $("attrCost")!.textContent = fmtINR(total);
  $("attrSub")!.textContent = leavers + " employees lost annually at ₹" + $input("sliderSal").value + "L avg.";
  $("bdRecruit")!.textContent = fmtINR(recruit);
  $("bdProd")!.textContent = fmtINR(prod);
  $("bdTrain")!.textContent = fmtINR(train);
  $("bdMgr")!.textContent = fmtINR(mgr);
  $("bdKnow")!.textContent = fmtINR(know);
  $("estTotal")!.textContent = fmtINR(total);
}

export default function HrAnalyticsEffects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    // BAR FILLS
    cleanups.push(setupBarFills(".charts-section", 0.2, 100));

    // CHART TABS
    document.querySelectorAll<HTMLElement>(".ctab").forEach((tab) => {
      const onClick = () => {
        document.querySelectorAll(".ctab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".chart-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        $("chart-" + tab.dataset.chart)!.classList.add("active");
        renderActiveChart(tab.dataset.chart!);
      };
      tab.addEventListener("click", onClick);
      cleanups.push(() => tab.removeEventListener("click", onClick));
    });

    // Draw first chart when the charts section first scrolls into view
    const chartObs = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          drawAttrition();
          chartObs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    const chartsSection = document.querySelector(".charts-section");
    if (chartsSection) chartObs.observe(chartsSection);
    cleanups.push(() => chartObs.disconnect());

    const onResize = () => {
      const active = document.querySelector(".chart-panel.active");
      if (active) renderActiveChart(active.id.replace("chart-", ""));
      drawPies();
    };
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));

    // ATTRITION ESTIMATOR
    ["sliderEmp", "sliderAttr", "sliderSal"].forEach((id) => {
      const el = $(id)!;
      el.addEventListener("input", calcAttrition);
      cleanups.push(() => el.removeEventListener("input", calcAttrition));
    });
    calcAttrition();

    // CAROUSEL, ADD-ONS, RAZORPAY
    cleanups.push(setupCarousel());
    cleanups.push(
      setupCommerce({
        tag: "HR Analytics — ORIGENNT",
        paidSub: "Engagement begins within 48 hours of payment.",
        addonEmpty: "Please select at least one add-on.",
        addonNamePrefix: "HR Analytics Add-Ons",
        addonDescPrefix: "Selected add-ons",
        successMsg: (email) =>
          "Your HR Analytics engagement begins within 48 hours. ORIGENNT will contact you at " + email + " to onboard.",
        extra: { noteKey: "states", id: "rzpStates", waLabel: "States" },
        waHeading: "HR Analytics Enquiry",
      }),
    );

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
