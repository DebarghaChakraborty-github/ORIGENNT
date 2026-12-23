"use client";

import { useEffect, useRef, useState } from "react";
import { useExternalScript } from "@/lib/use-external-script";

const CHART_JS = "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js";

type ChartInstance = { destroy: () => void };
type ChartCtor = new (ctx: CanvasRenderingContext2D, config: unknown) => ChartInstance;

const TIERS: { rate: number; label: string; attr: string }[] = [
  { rate: 0.12, label: "Standard · 12%", attr: "0.12" },
  { rate: 0.18, label: "Pro · 18%", attr: "0.18" },
  { rate: 0.25, label: "Elite · 25%", attr: "0.25" },
  { rate: 0.3, label: "Corporate · 30%", attr: "0.30" },
];

function fmt(n: number) {
  return Math.round(n).toLocaleString("en-IN");
}

/** Earnings calculator (old setTier / updateCalc / buildProjChart). */
export default function AffiliateCalculator() {
  const [rate, setRate] = useState(0.18);
  const [refs, setRefs] = useState(8);
  const [convPct, setConvPct] = useState(35);
  const [aov, setAov] = useState(4999);
  const ready = useExternalScript(CHART_JS);
  const canvas = useRef<HTMLCanvasElement>(null);

  const conv = convPct / 100;
  const conversions = Math.max(1, Math.round(refs * conv));
  const monthly = conversions * aov * rate;
  const quarterly = monthly * 3;
  const annual = monthly * 12;
  const rev = conversions * aov;

  useEffect(() => {
    if (!ready || !canvas.current) return;
    const Chart = (window as unknown as { Chart: ChartCtor }).Chart;
    const ctx = canvas.current.getContext("2d");
    if (!ctx) return;
    // 12-month projection with 15% growth
    const data = Array.from({ length: 12 }, (_, i) => monthly * Math.pow(1.15, i));
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
        datasets: [
          {
            label: "Projected Monthly (₹)",
            data: data,
            backgroundColor: data.map((_, i) => (i < 3 ? "rgba(204,34,41,.5)" : "rgba(204,34,41,.85)")),
            borderRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (v: { raw: number }) => "₹" + Math.round(v.raw).toLocaleString("en-IN") } },
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { family: "DM Sans", size: 9 }, color: "#7a7a7a" } },
          y: {
            grid: { color: "rgba(0,0,0,.05)" },
            ticks: {
              font: { family: "DM Sans", size: 9 },
              color: "#7a7a7a",
              callback: (v: number) => "₹" + v.toLocaleString("en-IN"),
            },
          },
        },
      },
    });
    return () => chart.destroy();
  }, [ready, monthly]);

  return (
    <div className="calc-wrap reveal">
      <div className="calc-controls">
        <div className="calc-title">Your Parameters</div>
        <div className="calc-sub">Drag sliders to model different scenarios</div>
        <div style={{ marginBottom: "20px" }}>
          <div
            style={{
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: ".1em",
              textTransform: "uppercase",
              color: "var(--text3)",
              marginBottom: "12px",
            }}
          >
            Select Your Tier
          </div>
          <div className="calc-tier-select">
            {TIERS.map((t) => (
              <div
                key={t.attr}
                className={`cts${rate === t.rate ? " active" : ""}`}
                data-rate={t.attr}
                onClick={() => setRate(t.rate)}
              >
                {t.label}
              </div>
            ))}
          </div>
        </div>
        <div className="slider-group">
          <div className="sl-label">
            <span className="sl-name">Monthly Referrals</span>{" "}
            <span className="sl-val" id="sl-refs-val">
              {refs}
            </span>
          </div>
          <input type="range" id="sl-refs" min="1" max="50" value={refs} onChange={(e) => setRefs(+e.target.value)} />
          <div className="sl-range">
            <span>1</span>
            <span>50</span>
          </div>
        </div>
        <div className="slider-group">
          <div className="sl-label">
            <span className="sl-name">Conversion Rate</span>{" "}
            <span className="sl-val" id="sl-conv-val">
              {conv * 100}%
            </span>
          </div>
          <input
            type="range"
            id="sl-conv"
            min="10"
            max="70"
            value={convPct}
            onChange={(e) => setConvPct(+e.target.value)}
          />
          <div className="sl-range">
            <span>10%</span>
            <span>70%</span>
          </div>
        </div>
        <div className="slider-group">
          <div className="sl-label">
            <span className="sl-name">Average Order Value (₹)</span>{" "}
            <span className="sl-val" id="sl-aov-val">
              ₹{aov.toLocaleString("en-IN")}
            </span>
          </div>
          <input
            type="range"
            id="sl-aov"
            min="599"
            max="9999"
            value={aov}
            step="200"
            onChange={(e) => setAov(+e.target.value)}
          />
          <div className="sl-range">
            <span>₹599</span>
            <span>₹9,999</span>
          </div>
        </div>
        <div style={{ padding: "20px", background: "var(--off)", border: "1px solid var(--rule)", marginTop: "8px" }}>
          <div
            style={{
              fontSize: "10.5px",
              fontWeight: "600",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: "var(--text3)",
              marginBottom: "12px",
            }}
          >
            Service Mix Assumption
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }} id="mix-display">
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
              <span style={{ color: "var(--text2)" }}>Internship Programs</span>{" "}
              <span style={{ fontWeight: "600", color: "var(--black)" }}>45%</span>
            </div>
            <div style={{ height: "2px", background: "var(--rule)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: "45%", background: "var(--red)" }}></div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
              <span style={{ color: "var(--text2)" }}>Career Services</span>{" "}
              <span style={{ fontWeight: "600", color: "var(--black)" }}>35%</span>
            </div>
            <div style={{ height: "2px", background: "var(--rule)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: "35%", background: "var(--ink2)" }}></div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
              <span style={{ color: "var(--text2)" }}>B2B Consulting</span>{" "}
              <span style={{ fontWeight: "600", color: "var(--black)" }}>20%</span>
            </div>
            <div style={{ height: "2px", background: "var(--rule)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: "20%", background: "var(--gold)" }}></div>
            </div>
          </div>
        </div>
      </div>
      <div className="calc-results">
        <div className="res-label">Projected Earnings</div>
        <div className="res-main">
          <div className="res-big-label">Monthly Commission</div>
          <div className="res-big-n">
            <sup>₹</sup>
            <span id="res-monthly">{fmt(monthly)}</span>
          </div>
          <div className="res-period">Based on your current parameters</div>
        </div>
        <div className="res-grid">
          <div className="rg">
            <div className="rg-l">Quarterly</div>
            <div className="rg-n">
              <sup>₹</sup>
              <span id="res-quarterly">{fmt(quarterly)}</span>
            </div>
          </div>
          <div className="rg">
            <div className="rg-l">Annual</div>
            <div className="rg-n">
              <sup>₹</sup>
              <span id="res-annual">{fmt(annual)}</span>
            </div>
          </div>
          <div className="rg">
            <div className="rg-l">Conversions/Mo</div>
            <div className="rg-n">
              <span id="res-convs">{conversions}</span>
            </div>
          </div>
          <div className="rg">
            <div className="rg-l">Revenue Generated</div>
            <div className="rg-n">
              <sup>₹</sup>
              <span id="res-rev">{fmt(rev)}</span>
            </div>
          </div>
        </div>
        <div className="proj-chart-wrap">
          <div
            style={{
              fontSize: "10px",
              fontWeight: "600",
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "var(--text3)",
              marginBottom: "12px",
            }}
          >
            12-Month Projection (with 15% growth)
          </div>
          <canvas id="projChart" ref={canvas}></canvas>
        </div>
        <div className="proj-note">
          Projection assumes 15% month-over-month growth in referral volume based on ORIGENNT&apos;s observed affiliate
          partner ramp-up data. Actual results depend on channel quality, audience fit, and product-market resonance.
          Commission rates are guaranteed per current tier agreement.
        </div>
      </div>
    </div>
  );
}
