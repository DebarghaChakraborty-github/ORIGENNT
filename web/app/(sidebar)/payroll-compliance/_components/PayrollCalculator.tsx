"use client";

import { useEffect, useState } from "react";

/** The "Employee Cost Calculator — FY 2026–27" (old calcPayroll()). Markup unchanged; values computed from state. */
export default function PayrollCalculator() {
  const [gross, setGross] = useState(30000);
  const [basicRaw, setBasicRaw] = useState(50);
  const [esiRaw, setEsiRaw] = useState(1);
  // The old script used toLocaleString() with the visitor's locale; match the server markup first, then switch.
  const [locale, setLocale] = useState<string | undefined>("en-US");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocale(undefined);
  }, []);
  const fmt = (n: number) => n.toLocaleString(locale);

  const basicPct = basicRaw / 100;
  const esiApplicable = esiRaw === 1 && gross <= 21000;

  const basic = Math.round(gross * basicPct);
  const epfEmp = Math.round(basic * 0.12);
  const epfEr = Math.round(basic * 0.12);
  const esiEmp = esiApplicable ? Math.round(gross * 0.0075) : 0;
  const esiEr = esiApplicable ? Math.round(gross * 0.0325) : 0;
  // Simple TDS estimate (new tax regime FY26-27)
  const annualGross = gross * 12;
  let annualTds = 0;
  if (annualGross > 700000) annualTds = Math.max(0, (annualGross - 700000) * 0.05);
  if (annualGross > 1000000) annualTds = 25000 + (annualGross - 1000000) * 0.1;
  if (annualGross > 1200000) annualTds = 45000 + (annualGross - 1200000) * 0.15;
  if (annualGross > 1500000) annualTds = 90000 + (annualGross - 1500000) * 0.2;
  const monthlyTds = Math.round(annualTds / 12);
  const pt = 200;

  const net = gross - epfEmp - esiEmp - monthlyTds - pt;
  const totalCtc = gross + epfEr + esiEr;

  return (
    <div className="payroll-calc">
      <div className="pc-title">Employee Cost Calculator — FY 2026–27</div>
      <div className="pc-field">
        <div className="pc-label">
          Gross Monthly Salary <span id="grossLabel">₹{fmt(gross)}</span>
        </div>
        <input
          type="range"
          id="grossSlider"
          min="10000"
          max="200000"
          value={gross}
          onChange={(e) => setGross(+e.target.value)}
          step="1000"
        />
      </div>
      <div className="pc-field">
        <div className="pc-label">
          Basic Pay % of Gross{" "}
          <span id="basicLabel">
            {Math.round(basicPct * 100) +
              "% " +
              (basicPct === 0.5 ? "(New Wage Code min)" : basicPct < 0.5 ? "(⚠ Below new minimum!)" : "")}
          </span>
        </div>
        <input
          type="range"
          id="basicSlider"
          min="40"
          max="70"
          value={basicRaw}
          onChange={(e) => setBasicRaw(+e.target.value)}
        />
      </div>
      <div className="pc-field">
        <div className="pc-label">
          ESI Applicable? <span id="esiLabel">{gross <= 21000 ? "Yes (salary ≤₹21,000)" : "No (salary >₹21,000)"}</span>
        </div>
        <input
          type="range"
          id="esiSlider"
          min="0"
          max="1"
          value={esiRaw}
          onChange={(e) => setEsiRaw(+e.target.value)}
          step="1"
        />
      </div>
      <div className="pc-breakdown">
        <div className="pb-row">
          <span className="pb-label">Gross Monthly Salary</span>
          <span className="pb-val" id="pbGross">
            ₹{fmt(gross)}
          </span>
        </div>
        <div className="pb-row">
          <span className="pb-label">Basic Pay (50% of gross)</span>
          <span className="pb-val" id="pbBasic">
            ₹{fmt(basic)}
          </span>
        </div>
        <div className="pb-row">
          <span className="pb-label">EPF — Employee (12% basic)</span>
          <span className="pb-val red" id="pbEpfEmp">
            −₹{fmt(epfEmp)}
          </span>
        </div>
        <div className="pb-row">
          <span className="pb-label">ESI — Employee (0.75% gross)</span>
          <span className="pb-val red" id="pbEsiEmp">
            {esiApplicable ? "−₹" + fmt(esiEmp) : "Not applicable"}
          </span>
        </div>
        <div className="pb-row">
          <span className="pb-label">TDS (estimated slab)</span>
          <span className="pb-val red" id="pbTds">
            −₹{fmt(monthlyTds)}
          </span>
        </div>
        <div className="pb-row">
          <span className="pb-label">Professional Tax (Odisha)</span>
          <span className="pb-val red">−₹200</span>
        </div>
        <div className="pb-row">
          <span className="pb-label">Approx. Net Take-Home</span>
          <span className="pb-val green" id="pbNet">
            ~₹{fmt(net)}
          </span>
        </div>
        <div className="pb-row">
          <span className="pb-label">EPF — Employer (12% basic)</span>
          <span className="pb-val dim" id="pbEpfEr">
            +₹{fmt(epfEr)} (your cost)
          </span>
        </div>
        <div className="pb-row">
          <span className="pb-label">ESI — Employer (3.25% gross)</span>
          <span className="pb-val dim" id="pbEsiEr">
            {esiApplicable ? "+₹" + fmt(esiEr) + " (your cost)" : "Not applicable"}
          </span>
        </div>
        <div className="pb-total">
          <span className="pb-total-label">Total CTC (Monthly)</span>{" "}
          <span className="pb-total-val" id="pbCtc">
            ₹{fmt(totalCtc)}
            <sub>/mo</sub>
          </span>
        </div>
      </div>
    </div>
  );
}
