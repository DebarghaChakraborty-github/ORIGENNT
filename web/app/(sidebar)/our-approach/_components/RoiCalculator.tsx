"use client";

import { useState } from "react";

function fmt(n: number) {
  if (n >= 10000000) return "₹" + (n / 10000000).toFixed(1) + "Cr";
  if (n >= 100000) return "₹" + (n / 100000).toFixed(1) + "L";
  if (n >= 1000) return "₹" + (n / 1000).toFixed(0) + "K";
  return "₹" + Math.round(n);
}

/** Engagement Value Estimator (old calcRoi()). Same formulas, same ids/classes. */
export default function RoiCalculator() {
  const [emp, setEmp] = useState(50);
  const [prac, setPrac] = useState(3);
  const [sal, setSal] = useState(40000);

  // ORIGENNT cost estimate
  const basePerEmp = prac <= 2 ? 150 : prac <= 4 ? 200 : 280;
  const monthlyOrig = Math.max(3000, emp * basePerEmp) + (prac - 1) * 2000;
  const annualOrig = monthlyOrig * 12;

  // In-house estimate (HR roles needed scale with headcount)
  const hrRoles = Math.max(1, Math.ceil(emp / 50) * 2 + prac - 1);
  const avgHrSalary = 55000;
  const inhouse = hrRoles * avgHrSalary * 12 * 1.3; // 30% overhead

  // Penalty risk avoided (EPF/ESI/TDS)
  const penaltyRisk = emp * sal * 0.04;

  // Time saved
  const timeSaved = Math.round(emp * 0.5 + prac * 8);

  const totalValue = inhouse - annualOrig + penaltyRisk;

  return (
    <div className="roi-calc-box">
      <div className="roi-calc-title">Engagement Value Estimator — ORIGENNT</div>
      <div className="roi-field">
        <div className="roi-label">
          Number of Employees <span id="empLabel">{emp}</span>
        </div>
        <input
          type="range"
          id="empSlider"
          min="10"
          max="500"
          value={emp}
          step="5"
          onChange={(e) => setEmp(+e.target.value)}
        />
      </div>
      <div className="roi-field">
        <div className="roi-label">
          Practice Areas Needed <span id="practiceLabel">{prac}</span>
        </div>
        <input
          type="range"
          id="practiceSlider"
          min="1"
          max="7"
          value={prac}
          step="1"
          onChange={(e) => setPrac(+e.target.value)}
        />
      </div>
      <div className="roi-field">
        <div className="roi-label">
          Avg. Employee Monthly Salary{" "}
          <span id="salaryLabel" suppressHydrationWarning>
            {"₹" + sal.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          id="salarySlider"
          min="20000"
          max="200000"
          value={sal}
          step="5000"
          onChange={(e) => setSal(+e.target.value)}
        />
      </div>
      <div className="roi-result-grid">
        <div className="roi-result-box">
          <div className="rrb-val" id="roiEstCost">
            {fmt(annualOrig)}
            <sub>/yr</sub>
          </div>
          <div className="rrb-lbl">Est. ORIGENNT Cost</div>
        </div>
        <div className="roi-result-box">
          <div className="rrb-val" id="roiInhouse">
            {fmt(inhouse)}
            <sub>/yr</sub>
          </div>
          <div className="rrb-lbl">Est. In-House Cost</div>
        </div>
        <div className="roi-result-box">
          <div className="rrb-val" id="roiPenaltyRisk">
            {fmt(penaltyRisk)}
          </div>
          <div className="rrb-lbl">Avg. Penalty Risk Avoided</div>
        </div>
        <div className="roi-result-box">
          <div className="rrb-val" id="roiTimeSaved">
            {timeSaved}
            <sub>hrs/yr</sub>
          </div>
          <div className="rrb-lbl">HR Admin Hours Saved</div>
        </div>
        <div className="roi-total">
          <span className="roi-total-lbl">Estimated Annual Value</span>{" "}
          <span className="roi-total-val" id="roiTotal">
            {fmt(totalValue)}
            <sub>/yr</sub>
          </span>
        </div>
      </div>
    </div>
  );
}
