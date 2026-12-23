"use client";

import { useState } from "react";

const feeData = {
  entry: { base: 0.0833, label: "8.33% of Annual CTC" },
  mid: { base: 0.11, label: "10–12% of Annual CTC" },
  senior: { base: 0.175, label: "15–20% of Annual CTC" },
  cxo: { base: 0.29, label: "25–33% of Annual CTC (retainer model)" },
  bluecollar: { base: 2500, label: "₹2,500 per worker (flat fee)" },
  graycollar: { base: 4750, label: "₹3,500–6,000 per worker (skill-verified)" },
} as const;
type Level = keyof typeof feeData;
const urgencyMult = { standard: 0, priority: 8000, urgent: 15000 } as const;
type Urgency = keyof typeof urgencyMult;

/** The "Interactive Fee Estimator" (old calcFee()). Markup unchanged; result is computed from state. */
export default function FeeCalculator() {
  const [level, setLevel] = useState<Level>("entry");
  const [ctcRaw, setCtcRaw] = useState("6");
  const [urgency, setUrgency] = useState<Urgency>("standard");

  const ctc = parseFloat(ctcRaw) || 6;
  const fd = feeData[level];
  let fee = 0;
  let note = "";
  if (level === "bluecollar") {
    fee = 2500 * ctc + urgencyMult[urgency];
    note = `Estimated fee for ${ctc} blue-collar workers at ₹2,500/worker${urgency !== "standard" ? " + urgency premium." : "."}`;
  } else if (level === "graycollar") {
    fee = 4750 * ctc + urgencyMult[urgency];
    note = `Estimated fee for ${ctc} grey-collar technicians at ₹4,750/worker avg.`;
  } else {
    const ctcPaise = ctc * 100000;
    fee = Math.round(ctcPaise * fd.base + urgencyMult[urgency]);
    note = `Estimated fee for ${fd.label} role at ₹${ctc}L CTC${urgency !== "standard" ? " with urgency premium." : "."}`;
  }
  const formatted = fee >= 100000 ? (fee / 100000).toFixed(1) + "L" : (fee / 1000).toFixed(0) + "K";

  return (
    <div className="price-calc">
      <div className="pc-title">Interactive Fee Estimator — Calculate Your Approximate Hiring Cost</div>
      <div className="pc-row">
        <div>
          <div className="pc-label">Role Level</div>
          <select
            className="pc-select"
            id="calcLevel"
            value={level}
            onChange={(e) => setLevel(e.target.value as Level)}
          >
            <option value="entry">Entry / Junior (up to ₹6L CTC)</option>
            <option value="mid">Mid-Level (₹6L–15L CTC)</option>
            <option value="senior">Senior / Leadership (₹15L–40L)</option>
            <option value="cxo">CXO / C-Suite (₹40L+)</option>
            <option value="bluecollar">Blue-Collar Worker</option>
            <option value="graycollar">Grey-Collar / Technician</option>
          </select>
        </div>
        <div>
          <div className="pc-label">Annual CTC (₹ Lakhs) — or Number of Workers</div>
          <input
            className="pc-input"
            type="number"
            id="calcCTC"
            value={ctcRaw}
            onChange={(e) => setCtcRaw(e.target.value)}
            min="1"
            placeholder="e.g. 6 for ₹6 LPA or 50 for 50 workers"
          />
        </div>
        <div>
          <div className="pc-label">Urgency</div>
          <select
            className="pc-select"
            id="calcUrgency"
            value={urgency}
            onChange={(e) => setUrgency(e.target.value as Urgency)}
          >
            <option value="standard">Standard (14–21 days)</option>
            <option value="priority">Priority (7–10 days)</option>
            <option value="urgent">Urgent (48–72 hours)</option>
          </select>
        </div>
      </div>
      <div className="pc-result">
        <div>
          <div className="pcr-label">Estimated ORIGENNT Fee</div>
          <div className="pcr-range" id="calcResult">
            <sup>₹</sup>
            {formatted}
          </div>
          <div className="pcr-note" id="calcNote">
            {note} Final fee confirmed after scope discussion. GST extra.
          </div>
        </div>
        <div className="pcr-cta">
          <button
            className="btn-red"
            data-rzp={'["Fee Estimate Enquiry","Based on calculator estimate",0,"Hiring enquiry from fee calculator."]'}
          >
            Discuss This Mandate →
          </button>
        </div>
      </div>
    </div>
  );
}
