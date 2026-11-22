"use client";

import { useState } from "react";

/*
 * ROI slider (.slider-engine) of web_digital_v2.html: updateSlider(i) on input + calcROI() (also run on load).
 * Like the old page, a slider's label/fill keep their initial markup until that slider is first moved.
 */

type I = 1 | 2 | 3 | 4;
const CFG: Record<
  I,
  { name: string; min: number; max: number; step?: string; init: number; label: string; pct: string }
> = {
  1: { name: "Monthly Website Visitors", min: 500, max: 50000, init: 5000, label: "5,000", pct: "25%" },
  2: { name: "Current Conversion Rate", min: 0.1, max: 5, step: "0.1", init: 1.2, label: "1.2%", pct: "12%" },
  3: { name: "Avg. Transaction Value (₹)", min: 500, max: 500000, init: 8000, label: "₹8,000", pct: "8%" },
  4: { name: "ORIGENNT Uplift Factor", min: 1, max: 5, step: "0.1", init: 2.8, label: "2.8×", pct: "56%" },
};
const labels: Record<I, (v: number) => string> = {
  1: (v) => v.toLocaleString("en-IN"),
  2: (v) => v.toFixed(1) + "%",
  3: (v) => "₹" + v.toLocaleString("en-IN"),
  4: (v) => v.toFixed(1) + "×",
};
const fmt = (v: number) => {
  if (v >= 10000000) return "₹" + (v / 10000000).toFixed(2) + "Cr";
  if (v >= 100000) return "₹" + (v / 100000).toFixed(1) + "L";
  return "₹" + Math.round(v).toLocaleString("en-IN");
};

export default function RoiSlider() {
  const [val, setVal] = useState<Record<I, number>>({ 1: 5000, 2: 1.2, 3: 8000, 4: 2.8 });
  const [moved, setMoved] = useState<Record<I, boolean>>({ 1: false, 2: false, 3: false, 4: false });

  // calcROI()
  const vis = val[1];
  const cr = val[2] / 100;
  const aov = val[3];
  const uf = val[4];
  const cur = vis * cr * aov;
  const after = cur * uf;
  const uplift = after - cur;
  const annual = uplift * 12;
  const pb = after > 0 ? Math.max(1, Math.round(65000 / uplift)) + "months" : "-";

  const rows = ([1, 2, 3, 4] as I[]).map((i) => {
    const c = CFG[i];
    const p = moved[i] ? ((val[i] - c.min) / (c.max - c.min)) * 100 + "%" : c.pct;
    return (
      <div className="slider-row" key={i}>
        <div className="sl-label-row">
          <span className="sl-name">{c.name}</span>
          <span className="sl-value" id={`sv${i}`}>
            {moved[i] ? labels[i](val[i]) : c.label}
          </span>
        </div>
        <div className="sl-track">
          <div className="sl-fill" id={`sf${i}`} style={{ width: p }}></div>
          <div className="sl-thumb" id={`st${i}`} style={{ left: p }}></div>
          <input
            type="range"
            className="sl-input"
            id={`s${i}`}
            min={String(c.min)}
            max={String(c.max)}
            step={c.step}
            value={val[i]}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVal((o) => ({ ...o, [i]: v }));
              setMoved((o) => ({ ...o, [i]: true }));
            }}
          />
        </div>
      </div>
    );
  });

  return (
    <div className="slider-engine">
      <div className="slider-controls">{rows}</div>
      <div className="slider-output">
        <div className="so-label">Projected Impact</div>
        <div className="so-metric">
          <span className="so-mname">Current Monthly Revenue</span>
          <span className="so-mval" id="om1">
            {fmt(cur)}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Post-Launch Revenue</span>
          <span className="so-mval pos" id="om2">
            {fmt(after)}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Monthly Uplift</span>
          <span className="so-mval gold" id="om3">
            {"+" + fmt(uplift)}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Annual Revenue Added</span>
          <span className="so-mval pos" id="om4">
            {fmt(annual)}
          </span>
        </div>
        <div className="so-metric">
          <span className="so-mname">Payback Period</span>
          <span className="so-mval" id="om5">
            {"~" + pb}
          </span>
        </div>
        <div className="so-note">
          Model based on avg. client outcomes. Actual results vary by sector and execution quality. ORIGENNT does not
          guarantee specific revenue targets.
        </div>
      </div>
    </div>
  );
}
