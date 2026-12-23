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
 * Port of the old change-management.html inline script (beyond cursor/sidebar/reveal): bar fills, change
 * readiness diagnostic + gauge, change cost estimator, carousel, add-ons, Razorpay modal.
 * Delegated effects component: the markup is static server HTML with the old ids/classes.
 */

function drawGauge(score: number) {
  const c = $("gaugeCanvas") as HTMLCanvasElement;
  const W = 180,
    H = 90;
  c.width = W * 2;
  c.height = H * 2;
  c.style.width = W + "px";
  c.style.height = H + "px";
  const ctx = c.getContext("2d")!;
  ctx.scale(2, 2);
  const cx = W / 2,
    cy = H - 4,
    r = 76;
  const startAngle = Math.PI,
    endAngle = 2 * Math.PI;
  // background arc
  ctx.beginPath();
  ctx.arc(cx, cy, r, startAngle, endAngle);
  ctx.strokeStyle = "rgba(255,255,255,.08)";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.stroke();
  // colored arc
  const fillAngle = startAngle + (score / 100) * Math.PI;
  const color = score >= 80 ? "#0d6b5e" : score >= 60 ? "#c9a84c" : score >= 40 ? "#e07b20" : "#CC2229";
  const grad = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
  grad.addColorStop(0, color + "99");
  grad.addColorStop(1, color);
  ctx.beginPath();
  ctx.arc(cx, cy, r, startAngle, fillAngle);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 12;
  ctx.stroke();
}

function calcChange() {
  const emp = +$input("sliderEmp").value;
  const sal = +$input("sliderSal").value * 100000;
  const multiplier = +$input("changeType").value;
  $("empCount")!.textContent = String(emp);
  $("avgSal")!.textContent = "₹" + $input("sliderSal").value + "L";

  const base = emp * sal * multiplier;
  const prod = base * 0.38;
  const attr = base * 0.28;
  const rework = base * 0.16;
  const mgr = base * 0.11;
  const morale = base * 0.07;
  const total = prod + attr + rework + mgr + morale;

  $("changeCost")!.textContent = fmtINR(total);
  $("changeSub")!.textContent =
    emp + " employees · ₹" + $input("sliderSal").value + "L avg. salary · Selected change type";
  $("bdProd")!.textContent = fmtINR(prod);
  $("bdAttr")!.textContent = fmtINR(attr);
  $("bdRework")!.textContent = fmtINR(rework);
  $("bdMgr")!.textContent = fmtINR(mgr);
  $("bdMorale")!.textContent = fmtINR(morale);
  $("estTotal")!.textContent = fmtINR(total);
}

export default function ChangeManagementEffects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const timers: number[] = [];
    const listen = (el: Element | Window | Document, ev: string, fn: EventListener) => {
      el.addEventListener(ev, fn);
      cleanups.push(() => el.removeEventListener(ev, fn));
    };

    // BAR FILLS (diagnostic section)
    cleanups.push(setupBarFills(".diagnostic-section", 0.2, 100));

    // CHANGE READINESS DIAGNOSTIC (old selectOpt / updateDiag)
    const scores: (number | null)[] = [null, null, null, null, null];
    const updateDiag = () => {
      scores.forEach((v, i) => {
        const fill = $("bd" + i)!;
        const valEl = $("bv" + i)!;
        if (v !== null) {
          fill.style.setProperty("--w", v + "%");
          timers.push(window.setTimeout(() => fill.classList.add("go"), 50));
          valEl.textContent = v + "%";
        }
      });
      const answered = scores.filter((s): s is number => s !== null);
      if (answered.length === 0) return;
      const avg = Math.round(answered.reduce((a, b) => a + b, 0) / answered.length);
      $("gaugeVal")!.textContent = String(avg);
      const label = $("readinessLabel")!;
      const sub = $("gaugeLabel")!;
      if (avg >= 80) {
        label.textContent = "High Readiness";
        label.style.color = "#0d6b5e";
        sub.textContent = "Strong foundation — launch with confidence";
      } else if (avg >= 60) {
        label.textContent = "Moderate Readiness";
        label.style.color = "#c9a84c";
        sub.textContent = "Some gaps — targeted preparation recommended";
      } else if (avg >= 40) {
        label.textContent = "Low Readiness";
        label.style.color = "#e07b20";
        sub.textContent = "Significant risk — structured program required";
      } else {
        label.textContent = "Critical Risk";
        label.style.color = "#CC2229";
        sub.textContent = "High failure probability — ORIGENNT diagnostic urgent";
      }
      drawGauge(avg);
    };
    document.querySelectorAll<HTMLElement>(".diag-opt").forEach((btn) => {
      listen(btn, "click", () => {
        const dim = +btn.dataset.dim!;
        const val = +btn.dataset.val!;
        btn
          .closest(".diag-options")!
          .querySelectorAll(".diag-opt")
          .forEach((b) => b.classList.remove("sel"));
        btn.classList.add("sel");
        scores[dim] = val;
        updateDiag();
      });
    });

    // CHANGE COST ESTIMATOR (sliders: addEventListener; select: old onchange=calcChange)
    ["sliderEmp", "sliderSal", "changeType"].forEach((id) =>
      listen($(id)!, id === "changeType" ? "change" : "input", calcChange),
    );
    calcChange();

    // CAROUSEL, ADD-ONS, RAZORPAY
    cleanups.push(setupCarousel());
    cleanups.push(
      setupCommerce({
        tag: "Change Management — ORIGENNT",
        paidSub: "Engagement begins within 48 hours of payment.",
        addonEmpty: "Please select at least one add-on.",
        addonNamePrefix: "Change Management Add-Ons",
        addonDescPrefix: "Selected add-ons",
        successMsg: (email) =>
          "Your Change Management engagement begins within 48 hours. ORIGENNT will contact you at " +
          email +
          " to schedule the kickoff call.",
        extra: { noteKey: "changeType", id: "rzpChange", waLabel: "Change Type" },
        waHeading: "Change Management Enquiry",
      }),
    );

    return () => {
      timers.forEach(clearTimeout);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
