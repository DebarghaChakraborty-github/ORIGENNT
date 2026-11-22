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
 * Port of the old learning-development.html inline script (beyond cursor/sidebar/reveal): bar fills, TNA radar
 * + priorities, catalogue filters, learning ROI calculator, skills-gap tabs, carousel, add-ons, Razorpay modal.
 * Delegated effects component: the markup is static server HTML with the old ids/classes.
 */

const dims = ["Leadership", "Sales", "Compliance", "Communication", "Digital", "Customer Svc"];
const benchmarks = [7.5, 7.2, 8.0, 7.0, 7.8, 7.5];

function drawRadar() {
  const c = document.getElementById("radarChart") as HTMLCanvasElement | null;
  if (!c) return;
  const W = 320,
    H = 280;
  c.width = W * 2;
  c.height = H * 2;
  c.style.width = W + "px";
  c.style.height = H + "px";
  const ctx = c.getContext("2d")!;
  ctx.scale(2, 2);
  const cx = W / 2,
    cy = H / 2,
    r = 100,
    n = dims.length;
  const angles = dims.map((_, i) => -Math.PI / 2 + (i / n) * Math.PI * 2);
  const val = (i: number) => +$input("sl" + i).value;

  // Grid rings
  for (let g = 2; g <= 10; g += 2) {
    ctx.beginPath();
    angles.forEach((a, i) => {
      const x = cx + Math.cos(a) * ((r * g) / 10);
      const y = cy + Math.sin(a) * ((r * g) / 10);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = "rgba(255,255,255,.06)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.15)";
    ctx.font = "8px Outfit";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(g), cx + 3, cy - (r * g) / 10 - 2);
  }
  // Spokes
  angles.forEach((a) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.strokeStyle = "rgba(255,255,255,.08)";
    ctx.lineWidth = 1;
    ctx.stroke();
  });
  // Benchmark polygon
  ctx.beginPath();
  angles.forEach((a, i) => {
    const x = cx + Math.cos(a) * ((r * benchmarks[i]) / 10);
    const y = cy + Math.sin(a) * ((r * benchmarks[i]) / 10);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(255,255,255,.05)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.2)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Current capability polygon
  ctx.beginPath();
  angles.forEach((a, i) => {
    const v = val(i);
    const x = cx + Math.cos(a) * ((r * v) / 10);
    const y = cy + Math.sin(a) * ((r * v) / 10);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  grad.addColorStop(0, "rgba(204,34,41,.35)");
  grad.addColorStop(1, "rgba(204,34,41,.08)");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = "#CC2229";
  ctx.lineWidth = 2;
  ctx.stroke();
  // Dots
  angles.forEach((a, i) => {
    const v = val(i);
    const x = cx + Math.cos(a) * ((r * v) / 10);
    const y = cy + Math.sin(a) * ((r * v) / 10);
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#CC2229";
    ctx.fill();
  });
  // Labels
  angles.forEach((a, i) => {
    const x = cx + Math.cos(a) * (r + 18);
    const y = cy + Math.sin(a) * (r + 18);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.font = "9px Outfit";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(dims[i], x, y);
  });
}

function updatePriorities() {
  const gaps = dims.map((d, i) => {
    const v = +$input("sl" + i).value;
    return { name: d, score: v, gap: benchmarks[i] - v };
  });
  gaps.sort((a, b) => b.gap - a.gap);
  const list = $("priorityList")!;
  const rows = gaps.slice(0, 4).map((g) => {
    const badge = g.gap > 3 ? "high" : g.gap > 1.5 ? "med" : "low";
    const label = g.gap > 3 ? "Critical Gap" : g.gap > 1.5 ? "Moderate Gap" : "On Track";
    const row = document.createElement("div");
    row.className = "tna-pri-row";
    const name = document.createElement("span");
    name.className = "tna-pri-name";
    name.textContent = g.name;
    const b = document.createElement("span");
    b.className = "tna-pri-badge " + badge;
    b.textContent = label;
    row.append(name, b);
    return row;
  });
  list.replaceChildren(...rows);
}

function updateTNA() {
  dims.forEach((_, i) => {
    $("sv" + i)!.textContent = String(+$input("sl" + i).value);
  });
  drawRadar();
  updatePriorities();
}

function calcROI() {
  const emp = +$input("roiSliderEmp").value;
  const sal = +$input("roiSliderSal").value * 100000;
  const invest = +$input("roiSliderInvest").value;
  $("roiEmp")!.textContent = String(emp);
  $("roiSal")!.textContent = "₹" + $input("roiSliderSal").value + "L";
  $("roiInvest")!.textContent = "₹" + invest.toLocaleString("en-IN");

  const totalInvest = emp * invest;
  const prodGain = emp * sal * 0.22;
  const attrSaving = emp * sal * 0.18 * 0.41 * 0.32; // attrition rate * reduction * cost factor
  const errorReduction = emp * sal * 0.04;
  const complianceAvoid = emp * 2500;
  const totalReturn = prodGain + attrSaving + errorReduction + complianceAvoid;
  const netReturn = totalReturn - totalInvest;
  const roiPct = totalInvest > 0 ? Math.round((netReturn / totalInvest) * 100) : 0;

  $("roiResult")!.textContent = roiPct + "%";
  $("roiSub")!.textContent = "Net return of " + fmtINR(netReturn) + " on " + fmtINR(totalInvest) + " investment";
  $("roiBdCost")!.textContent = fmtINR(totalInvest);
  $("roiBdProd")!.textContent = "+" + fmtINR(prodGain);
  $("roiBdAttr")!.textContent = "+" + fmtINR(attrSaving);
  $("roiBdError")!.textContent = "+" + fmtINR(errorReduction);
  $("roiBdComp")!.textContent = "+" + fmtINR(complianceAvoid);
  $("roiNet")!.textContent = fmtINR(netReturn);
}

export default function LearningDevelopmentEffects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const timers: number[] = [];
    const listen = (el: Element | Window | Document, ev: string, fn: EventListener) => {
      el.addEventListener(ev, fn);
      cleanups.push(() => el.removeEventListener(ev, fn));
    };

    // BAR FILLS
    cleanups.push(setupBarFills(".tna-section,.gap-section", 0.15, 120));

    // TNA: sector buttons (old selectSector — also recalculates) and sliders (old oninput=updateTNA)
    document.querySelectorAll<HTMLElement>(".tna-opt").forEach((btn) => {
      listen(btn, "click", () => {
        document.querySelectorAll(".tna-opt").forEach((b) => b.classList.remove("sel"));
        btn.classList.add("sel");
        updateTNA();
      });
    });
    dims.forEach((_, i) => listen($("sl" + i)!, "input", updateTNA));
    timers.push(
      window.setTimeout(() => {
        drawRadar();
        updatePriorities();
      }, 200),
    );
    listen(window, "resize", () => drawRadar());

    // CATALOGUE FILTERS
    document.querySelectorAll<HTMLElement>(".cat-filter").forEach((btn) => {
      listen(btn, "click", () => {
        document.querySelectorAll(".cat-filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        document.querySelectorAll<HTMLElement>(".cat-card").forEach((card) => {
          if (filter === "all" || card.dataset.cat === filter) card.classList.remove("hidden");
          else card.classList.add("hidden");
        });
      });
    });

    // LEARNING ROI CALCULATOR
    ["roiSliderEmp", "roiSliderSal", "roiSliderInvest"].forEach((id) => listen($(id)!, "input", calcROI));
    calcROI();

    // SKILLS GAP TABS
    document.querySelectorAll<HTMLElement>(".gtab").forEach((tab) => {
      listen(tab, "click", () => {
        document.querySelectorAll(".gtab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".gap-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        $("gap-" + tab.dataset.gap)!.classList.add("active");
        // Re-trigger bar fills
        document.querySelectorAll("#gap-" + tab.dataset.gap + " .dc-bar-fill").forEach((f, i) => {
          f.classList.remove("go");
          timers.push(window.setTimeout(() => f.classList.add("go"), i * 100 + 50));
        });
      });
    });
    // Trigger initial bars
    timers.push(
      window.setTimeout(() => {
        document.querySelectorAll("#gap-bfsi .dc-bar-fill").forEach((f, i) => {
          timers.push(window.setTimeout(() => f.classList.add("go"), i * 100));
        });
      }, 400),
    );

    // CAROUSEL, ADD-ONS, RAZORPAY
    cleanups.push(setupCarousel());
    cleanups.push(
      setupCommerce({
        tag: "Learning & Development — ORIGENNT",
        paidSub: "Programme kickoff within 48 hours of payment.",
        addonEmpty: "Please select at least one programme.",
        addonNamePrefix: "L&D Programmes",
        addonDescPrefix: "Selected programmes",
        successMsg: (email) =>
          "Your L&D programme begins within 48 hours. ORIGENNT will contact you at " +
          email +
          " to schedule the kickoff call.",
        extra: { noteKey: "focus", id: "rzpFocus", waLabel: "Training Focus" },
        waHeading: "L&D Enquiry",
      }),
    );

    return () => {
      timers.forEach(clearTimeout);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
