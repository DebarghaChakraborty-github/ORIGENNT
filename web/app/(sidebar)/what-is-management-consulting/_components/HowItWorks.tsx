"use client";

import { useState } from "react";

const hiwData = [
  {
    name: "Diagnose",
    desc: "Stakeholder interviews, data review, and process mapping to define the real problem — which is often different from the one we were first told about. No recommendations are made until this phase is complete.",
    output: "Diagnostic findings report",
    involve: "High — interviews & data access",
  },
  {
    name: "Design",
    desc: "A specific, sequenced plan with clear ownership and success metrics — reviewed and agreed with your leadership team before anything moves into execution.",
    output: "Engagement design document",
    involve: "Medium — leadership review & sign-off",
  },
  {
    name: "Mobilise",
    desc: "Communication, training, and early pilots to get the organisation ready for the change before it is rolled out in full — reducing resistance later.",
    output: "Pilot results & rollout plan",
    involve: "Medium — pilot teams involved",
  },
  {
    name: "Deliver",
    desc: "Full implementation with ORIGENNT embedded alongside your team, not observing from the outside. This is where most of the engagement time is spent.",
    output: "Implemented changes in-market",
    involve: "High — joint working sessions",
  },
  {
    name: "Sustain & Transfer",
    desc: "Documentation, internal training, and a formal handover so the result outlasts the engagement — with your team able to run it independently.",
    output: "Playbooks & handover training",
    involve: "Medium — internal owner trained",
  },
];

const tabs = [
  { num: "01", name: "Diagnose", time: "~20% of engagement" },
  { num: "02", name: "Design", time: "~15% of engagement" },
  { num: "03", name: "Mobilise", time: "~15% of engagement" },
  { num: "04", name: "Deliver", time: "~35% of engagement" },
  { num: "05", name: "Sustain & Transfer", time: "~15% of engagement" },
];

const segs = [
  { grow: "20", bg: "var(--red)", pct: "20%", legend: "Diagnose" },
  { grow: "15", bg: "#e07b20", pct: "15%", legend: "Design" },
  { grow: "15", bg: "var(--gold)", pct: "15%", legend: "Mobilise" },
  { grow: "35", bg: "var(--teal)", pct: "35%", legend: "Deliver" },
  { grow: "15", bg: "var(--navy)", pct: "15%", legend: "Sustain" },
];

/** Interactive phase tabs of management-c.html ("HOW IT WORKS"); same classes/ids as the old markup. */
export default function HowItWorks() {
  const [i, setI] = useState(0);
  const d = hiwData[i];
  return (
    <div className="hiw-layout">
      <div className="hiw-tabs" id="hiwTabs" role="tablist" aria-label="Engagement phases">
        {tabs.map((t, n) => (
          <button
            key={t.num}
            className={`hiw-tab${n === i ? " active" : ""}`}
            data-phase={n}
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
          >
            <span className="hiw-tab-num">{t.num}</span>
            <span>
              <span className="hiw-tab-name">{t.name}</span>
              <span className="hiw-tab-time">{t.time}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="hiw-panel">
        <h3 className="hiw-panel-h" id="hiwH">
          {d.name}
        </h3>
        <p className="hiw-panel-desc" id="hiwDesc">
          {d.desc}
        </p>
        <div className="hiw-chart-lbl">Typical Time Allocation Across the Engagement</div>
        <div className="hiw-alloc-track" id="hiwAlloc">
          {segs.map((g, n) => (
            <div
              key={g.legend}
              className={`hiw-alloc-seg${n === i ? " active" : ""}`}
              data-seg={n}
              style={{ flexGrow: g.grow, background: g.bg }}
            >
              {g.pct}
            </div>
          ))}
        </div>
        <div className="hiw-alloc-legend">
          {segs.map((g, n) => (
            <span key={g.legend}>
              <i style={{ background: g.bg }}></i>
              {g.legend}
              {n < segs.length - 1 ? " " : null}
            </span>
          ))}
        </div>
        <div className="hiw-detail-grid">
          <div className="hiw-detail-cell">
            <div className="hiw-detail-lbl">Primary Output</div>
            <div className="hiw-detail-val" id="hiwOutput">
              {d.output}
            </div>
          </div>
          <div className="hiw-detail-cell">
            <div className="hiw-detail-lbl">Your Team&apos;s Involvement</div>
            <div className="hiw-detail-val" id="hiwInvolve">
              {d.involve}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
