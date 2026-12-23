"use client";

import { useState } from "react";

/* .slider-engine — the old updateSlider() (runs on load and on every input), now derived from state. */

type Key = "rev" | "budget" | "time" | "leads";
const RANGES: Record<Key, [number, number]> = {
  rev: [1, 500],
  budget: [26000, 1250000],
  time: [1, 24],
  leads: [0, 1000],
};
const pct = (k: Key, v: number) => ((v - RANGES[k][0]) / (RANGES[k][1] - RANGES[k][0])) * 100 + "%";

export default function GrowthSlider() {
  const [v, setV] = useState<Record<Key, number>>({ rev: 10, budget: 45000, time: 6, leads: 25 });
  const { rev, budget, time, leads } = v;
  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement>) => setV((o) => ({ ...o, [k]: +e.target.value }));

  // Calculate projections
  const budgetFactor = Math.min(4, budget / 45000);
  const timeFactor = Math.min(2, time / 6);
  const projLeads = Math.round(leads * (1.5 + budgetFactor * 0.8) * Math.min(timeFactor, 1.5));
  const growth = leads > 0 ? Math.round((projLeads / leads - 1) * 100) : 200;
  const revLift = Math.round(rev * 0.15 * budgetFactor * 10) / 10;
  const roi = budget > 0 ? Math.round(((revLift * 100000 * time) / budget) * 10) / 10 : 0;
  let pkg;
  if (budget < 30000) pkg = "Landing Page";
  else if (budget < 60000) pkg = "5-Page Business Site";
  else if (budget < 120000) pkg = "10-Page Corporate / Next.js";
  else if (budget < 500000) pkg = "Custom E-Commerce / Full Stack";
  else pkg = "Enterprise Platform";

  const row = (k: Key, name: string, id: string, label: string) => (
    <div className="slider-row">
      <div className="sl-label-row">
        <span className="sl-name">{name}</span>
        <span className="sl-value" id={`${id}Label`}>
          {label}
        </span>
      </div>
      <div className="sl-track">
        <div className="sl-fill" id={`${id}Fill`} style={{ width: pct(k, v[k]) }}></div>
        <input
          type="range"
          className="sl-input"
          id={id}
          min={String(RANGES[k][0])}
          max={String(RANGES[k][1])}
          value={v[k]}
          onChange={set(k)}
        />
        <div className="sl-thumb" id={`${id}Thumb`} style={{ left: pct(k, v[k]) }}></div>
      </div>
    </div>
  );

  return (
    <div className="slider-engine">
      <div className="slider-controls">
        {row("rev", "Monthly Revenue (₹ Lakhs)", "slRev", rev >= 100 ? `₹${(rev / 100).toFixed(1)}Cr` : `₹${rev} L`)}
        {row(
          "budget",
          "Web Investment Budget (₹)",
          "slBudget",
          budget >= 100000 ? `₹${(budget / 100000).toFixed(1)}L` : `₹${budget.toLocaleString("en-IN")}`,
        )}
        {row("time", "Timeline (months)", "slTime", time + " month" + (time > 1 ? "s" : ""))}
        {row("leads", "Current Monthly Leads", "slLeads", leads + " leads")}
      </div>
      <div className="slider-output">
        <div className="so-label">Projected Outcomes — ORIGENNT Model</div>
        <div className="so-metric">
          <span className="so-mname">Projected Monthly Leads</span>
          <span className="so-mval pos" id="outLeads">
            {projLeads}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Lead Increase</span>
          <span className="so-mval pos" id="outGrowth">
            {"+" + growth + "%"}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Estimated Revenue Uplift</span>
          <span className="so-mval gold" id="outRevenue">
            {"₹" + revLift + " L/mo"}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Digital ROI (6 months)</span>
          <span className="so-mval pos" id="outROI">
            {roi + "×"}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Recommended Package</span>
          <span className="so-mval" id="outPackage" style={{ fontSize: "12px", color: "var(--gold)" }}>
            {pkg}
          </span>
        </div>
        <div className="so-note">Projections based on ORIGENNT client averages. Contact us for a bespoke estimate.</div>
      </div>
    </div>
  );
}
