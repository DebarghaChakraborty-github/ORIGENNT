"use client";

import { useState } from "react";

type Level = "cxo" | "csuite" | "vp" | "dir";
type Brief = { level: Level; fee: number; ctc: string; loc: string; urg: string; urgmod: number };

const LEVEL_LABEL: Record<Level, string> = {
  cxo: "CXO / MD / CEO",
  csuite: "C-Suite",
  vp: "VP / Head of Function",
  dir: "Director / Senior Manager",
};
const CTC_MAP: Record<string, { lo: number; hi: number }> = {
  "20-40": { lo: 20, hi: 40 },
  "40-80": { lo: 40, hi: 80 },
  "80-150": { lo: 80, hi: 150 },
  "150+": { lo: 150, hi: 250 },
};

/** "Build your mandate brief" (old selectBrief / updateBrief / submitMandate). Markup unchanged. */
export default function BriefBuilder() {
  const [b, setB] = useState<Brief>({
    level: "csuite",
    fee: 0.1,
    ctc: "40-80",
    loc: "Eastern India",
    urg: "Standard",
    urgmod: 1,
  });
  const [func, setFunc] = useState("Finance");
  const [sector, setSector] = useState("BFSI");

  const opt = (sel: boolean) => (sel ? "brief-opt sel" : "brief-opt");

  const { lo, hi } = CTC_MAP[b.ctc];
  const adjFee = b.fee * b.urgmod;
  const fLo = Math.round(lo * adjFee);
  const fHi = Math.round(hi * adjFee);
  const rzpArgs = JSON.stringify([
    "Executive Search Mandate: " + func + " · " + sector,
    0,
    "Confidential mandate — " + func + ", " + sector + ", " + b.loc + ", CTC: ₹" + b.ctc + "L",
  ]);

  return (
    <div className="brief-grid">
      <div className="brief-left">
        <div className="brief-title">Mandate Configuration</div>
        <div className="brief-sub">
          Select your search parameters. The mandate preview and fee estimate update live.
        </div>
        <div className="brief-field">
          <div className="brief-field-label">Role Level</div>
          <div className="brief-opts" id="levelOpts">
            <button className={opt(b.level === "cxo")} onClick={() => setB({ ...b, level: "cxo", fee: 0.12 })}>
              CXO / MD / CEO
            </button>{" "}
            <button className={opt(b.level === "csuite")} onClick={() => setB({ ...b, level: "csuite", fee: 0.1 })}>
              C-Suite (CFO, COO, CTO…)
            </button>{" "}
            <button className={opt(b.level === "vp")} onClick={() => setB({ ...b, level: "vp", fee: 0.085 })}>
              VP / Head of Function
            </button>{" "}
            <button className={opt(b.level === "dir")} onClick={() => setB({ ...b, level: "dir", fee: 0.07 })}>
              Director / Senior Manager
            </button>
          </div>
        </div>
        <div className="brief-field">
          <div className="brief-field-label">Function</div>
          <select className="brief-select" id="funcSelect" value={func} onChange={(e) => setFunc(e.target.value)}>
            <option value="Finance">Finance / CFO</option>
            <option value="Technology">Technology / CTO / CIO</option>
            <option value="Operations">Operations / COO</option>
            <option value="Sales & Marketing">{"Sales & Marketing"}</option>
            <option value="Human Resources">Human Resources / CHRO</option>
            <option value="Strategy">{"Strategy & Business Development"}</option>
            <option value="Supply Chain">Supply Chain / Procurement</option>
            <option value="Legal & Compliance">{"Legal & Compliance"}</option>
            <option value="General Management">{"General Management / P&L"}</option>
          </select>
        </div>
        <div className="brief-field">
          <div className="brief-field-label">Annual CTC Band (₹ Lakh)</div>
          <div className="brief-opts" id="ctcOpts">
            <button className={opt(b.ctc === "20-40")} onClick={() => setB({ ...b, ctc: "20-40" })}>
              ₹20–40L
            </button>{" "}
            <button className={opt(b.ctc === "40-80")} onClick={() => setB({ ...b, ctc: "40-80" })}>
              ₹40–80L
            </button>{" "}
            <button className={opt(b.ctc === "80-150")} onClick={() => setB({ ...b, ctc: "80-150" })}>
              ₹80L–1.5Cr
            </button>{" "}
            <button className={opt(b.ctc === "150+")} onClick={() => setB({ ...b, ctc: "150+" })}>
              ₹1.5Cr+
            </button>
          </div>
        </div>
        <div className="brief-field">
          <div className="brief-field-label">Location Scope</div>
          <div className="brief-opts" id="locOpts">
            <button className={opt(b.loc === "Eastern India")} onClick={() => setB({ ...b, loc: "Eastern India" })}>
              Eastern India
            </button>{" "}
            <button className={opt(b.loc === "Pan-India")} onClick={() => setB({ ...b, loc: "Pan-India" })}>
              Pan-India
            </button>{" "}
            <button className={opt(b.loc === "Global / NRI")} onClick={() => setB({ ...b, loc: "Global / NRI" })}>
              Global / NRI
            </button>
          </div>
        </div>
        <div className="brief-field">
          <div className="brief-field-label">Sector</div>
          <select className="brief-select" id="sectorSelect" value={sector} onChange={(e) => setSector(e.target.value)}>
            <option>BFSI</option>
            <option>Manufacturing</option>
            <option>Healthcare</option>
            <option>{"Real Estate & Infrastructure"}</option>
            <option>Retail / FMCG</option>
            <option>{"IT & Technology"}</option>
            <option>{"Logistics & Supply Chain"}</option>
            <option>Education</option>
            <option>{"Energy & Resources"}</option>
          </select>
        </div>
        <div className="brief-field">
          <div className="brief-field-label">Search Urgency</div>
          <div className="brief-opts" id="urgOpts">
            <button className={opt(b.urg === "Urgent")} onClick={() => setB({ ...b, urg: "Urgent", urgmod: 1.15 })}>
              {"Urgent (<45 days)"}
            </button>{" "}
            <button className={opt(b.urg === "Standard")} onClick={() => setB({ ...b, urg: "Standard", urgmod: 1 })}>
              Standard (60–90 days)
            </button>{" "}
            <button className={opt(b.urg === "Flexible")} onClick={() => setB({ ...b, urg: "Flexible", urgmod: 0.95 })}>
              Flexible (90–120 days)
            </button>
          </div>
        </div>
      </div>
      <div className="brief-right">
        <div className="brief-preview" id="briefPreview">
          <div className="bp-header">
            <div className="bp-title" id="bpTitle">
              {func + " · " + sector + " · " + b.loc}
            </div>
            <div className="bp-badge" id="bpBadge">
              CONFIDENTIAL
            </div>
          </div>
          <div className="bp-rows">
            <div className="bp-row">
              <span className="bp-row-lbl">Role Level</span>
              <span className="bp-row-val" id="bpLevel">
                {LEVEL_LABEL[b.level]}
              </span>
            </div>
            <div className="bp-row">
              <span className="bp-row-lbl">Function</span>
              <span className="bp-row-val" id="bpFunc">
                {func}
              </span>
            </div>
            <div className="bp-row">
              <span className="bp-row-lbl">CTC Band</span>
              <span className="bp-row-val" id="bpCtc">
                {"₹" + b.ctc.replace("-", "–") + " Lakh per annum"}
              </span>
            </div>
            <div className="bp-row">
              <span className="bp-row-lbl">Location</span>
              <span className="bp-row-val" id="bpLoc">
                {b.loc === "Eastern India" ? "Eastern India (Odisha / WB / Jharkhand)" : b.loc}
              </span>
            </div>
            <div className="bp-row">
              <span className="bp-row-lbl">Sector</span>
              <span className="bp-row-val" id="bpSector">
                {sector}
              </span>
            </div>
            <div className="bp-row">
              <span className="bp-row-lbl">Urgency</span>
              <span className="bp-row-val" id="bpUrg">
                {b.urg +
                  " · " +
                  (b.urg === "Urgent" ? "Target <45 days" : b.urg === "Standard" ? "60–90 days" : "90–120 days")}
              </span>
            </div>
            <div className="bp-row">
              <span className="bp-row-lbl">Methodology</span>
              <span className="bp-row-val">Retained search · Research-led · Fully confidential</span>
            </div>
            <div className="bp-row">
              <span className="bp-row-lbl">Guarantee</span>
              <span className="bp-row-val">90-day unconditional replacement guarantee</span>
            </div>
          </div>
        </div>
        <div className="brief-fee-box">
          <div className="brief-fee-lbl">Indicative Search Fee (excl. GST)</div>
          <div className="brief-fee-val" id="briefFeeVal">
            {"₹" + fLo + "L – ₹" + fHi + "L"}
          </div>
          <div className="brief-fee-sub" id="briefFeeSub">
            {"Retained fee: " +
              (adjFee * 100).toFixed(0) +
              "% of first-year CTC · Payable in 3 milestones · Confirmed at mandate scoping call"}
          </div>
        </div>
        <div style={{ marginTop: "16px" }}>
          <button className="btn-red" style={{ width: "100%", textAlign: "center" }} data-rzp={rzpArgs}>
            Submit This Mandate Confidentially →
          </button>
          <div
            style={{
              fontSize: "11px",
              fontWeight: "300",
              color: "rgba(255,255,255,.35)",
              textAlign: "center",
              marginTop: "10px",
            }}
          >
            Response within 24 hours · No obligation · Fully confidential
          </div>
        </div>
      </div>
    </div>
  );
}
