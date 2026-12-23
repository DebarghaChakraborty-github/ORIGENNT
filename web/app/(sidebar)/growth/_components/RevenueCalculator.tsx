"use client";

import { useState } from "react";

const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Old calcGap(): the three sliders, their value labels and the gap result (same ids / classes). */
export default function RevenueCalculator() {
  const [rev, setRev] = useState(200000);
  const [ref, setRef] = useState(60);
  const [conv, setConv] = useState(20);
  const refFactor = ref / 100;
  const convFactor = (60 - Math.min(conv, 60)) / 60;
  const pricingGap = 0.25;
  const gap = Math.round(rev * (refFactor * 0.4 + convFactor * 0.4 + pricingGap * 0.2));
  const potential = rev + gap;
  return (
    <div className="calc-left">
      <div className="calc-field">
        <div className="calc-field-label">
          Current Monthly Revenue <strong id="revVal">{fmt(rev)}</strong>
        </div>
        <input
          type="range"
          id="revSlider"
          min="50000"
          max="2000000"
          value={rev}
          step="10000"
          onChange={(e) => setRev(parseInt(e.target.value))}
        />
      </div>
      <div className="calc-field">
        <div className="calc-field-label">
          Referral Dependency (%) <strong id="refVal">{ref}%</strong>
        </div>
        <input
          type="range"
          id="refSlider"
          min="0"
          max="100"
          value={ref}
          step="5"
          onChange={(e) => setRef(parseInt(e.target.value))}
        />
      </div>
      <div className="calc-field">
        <div className="calc-field-label">
          Current Lead Conversion Rate (%) <strong id="convVal">{conv}%</strong>
        </div>
        <input
          type="range"
          id="convSlider"
          min="5"
          max="80"
          value={conv}
          step="5"
          onChange={(e) => setConv(parseInt(e.target.value))}
        />
      </div>
      <div className="calc-result">
        <div className="cr-lbl">Estimated Monthly Revenue Gap</div>
        <div className="cr-val" id="gapVal">
          <sup>₹</sup>
          {gap.toLocaleString("en-IN")}
        </div>
        <div className="cr-sub" id="gapSub">
          {"At your current revenue of " +
            fmt(rev) +
            "/month, your estimated monthly revenue gap is " +
            fmt(gap) +
            ". That's a potential of " +
            fmt(potential) +
            "/month — " +
            Math.round((potential / rev) * 10) / 10 +
            "× your current revenue — with the right systems installed."}
        </div>
      </div>
    </div>
  );
}
