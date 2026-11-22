"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { useExternalScript } from "@/lib/use-external-script";

const CHART_JS = "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js";

type Metric = "revenue" | "attrition" | "decision" | "execution" | "founder";

// Old chartData, word for word (title/note were never displayed by the old script).
const chartData: Record<
  Metric,
  { labels: string[]; origennt: number[]; peer: number[]; ylabel: string; title: string; note: string }
> = {
  revenue: {
    labels: ["Month 0", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"],
    origennt: [100, 104, 110, 120, 134, 152, 168],
    peer: [100, 101, 102, 103, 103, 104, 105],
    ylabel: "Revenue Index (Base 100)",
    title: "Revenue Growth Index — ORIGENNT Engaged vs. Peer MSMEs",
    note: "Based on 6-month trailing average across comparable revenue band (₹5–50Cr). Baseline = 100.",
  },
  attrition: {
    labels: ["Month 0", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"],
    origennt: [24, 22, 19, 17, 14, 11, 9],
    peer: [24, 24, 25, 24, 25, 25, 24],
    ylabel: "Annualised Attrition Rate (%)",
    title: "Employee Attrition — ORIGENNT Engaged vs. Unadvised MSMEs",
    note: "Lower is better. ORIGENNT engagements include Workforce Execution and Org Design interventions.",
  },
  decision: {
    labels: ["Month 0", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"],
    origennt: [67, 58, 48, 40, 34, 30, 28],
    peer: [67, 66, 68, 65, 67, 66, 67],
    ylabel: "Average Days to Key Decision",
    title: "Decision Speed — Days from Identification to Resolution",
    note: "Lower is better. Delegation frameworks and decision-rights design are introduced in Phase 2.",
  },
  execution: {
    labels: ["Month 0", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"],
    origennt: [52, 59, 67, 75, 81, 87, 91],
    peer: [52, 53, 52, 54, 53, 52, 54],
    ylabel: "Strategy Execution Rate (%)",
    title: "Execution Rate — % of Strategic Initiatives Completed On-Time",
    note: "Higher is better. ORIGENNT introduces Execution Scorecards and monthly accountability reviews.",
  },
  founder: {
    labels: ["Month 0", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"],
    origennt: [100, 94, 85, 74, 62, 52, 42],
    peer: [100, 101, 103, 102, 104, 103, 104],
    ylabel: "Founder Decision Load Index (Base 100)",
    title: "Founder Decision Load Reduction — ORIGENNT vs. Peers",
    note: "Lower is better. Org Design and delegation frameworks systematically reduce the founder bottleneck.",
  },
};

const TABS: [Metric, string][] = [
  ["revenue", "Revenue Growth"],
  ["attrition", "Attrition"],
  ["decision", "Decision Speed"],
  ["execution", "Execution Rate"],
  ["founder", "Founder Load"],
];

/* eslint-disable @typescript-eslint/no-explicit-any -- Chart.js is a CDN global (no types) */
type ChartInstance = { data: any; options: any; update: (mode?: string) => void; destroy: () => void };

/** Chart tabs + canvas of the "Industry Benchmarks" section (old initChart()/switchChart()). */
export default function BenchmarkChart() {
  const ready = useExternalScript(CHART_JS);
  const canvas = useRef<HTMLCanvasElement>(null);
  const chart = useRef<ChartInstance | null>(null);
  // the tooltip callback reads the current metric, like the old global `activeMetric`
  const activeMetric = useRef<Metric>("revenue");
  const [active, setActive] = useState<Metric>("revenue");

  useEffect(() => {
    if (!ready || !canvas.current) return;
    const Chart = (window as any).Chart;
    const ctx = canvas.current.getContext("2d");
    const d = chartData[activeMetric.current];
    const instance: ChartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: d.labels,
        datasets: [
          {
            label: "ORIGENNT-Engaged",
            data: d.origennt,
            borderColor: "#CC2229",
            backgroundColor: "rgba(204,34,41,.08)",
            borderWidth: 2.5,
            pointBackgroundColor: "#CC2229",
            pointRadius: 5,
            pointHoverRadius: 7,
            tension: 0.4,
            fill: true,
          },
          {
            label: "Unadvised Peer MSMEs",
            data: d.peer,
            borderColor: "#c2bfba",
            backgroundColor: "rgba(194,191,186,.06)",
            borderWidth: 2,
            pointBackgroundColor: "#c2bfba",
            pointRadius: 4,
            pointHoverRadius: 6,
            tension: 0.4,
            borderDash: [6, 4],
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0d0d0d",
            titleColor: "#fff",
            bodyColor: "rgba(255,255,255,.7)",
            padding: 14,
            borderColor: "rgba(255,255,255,.08)",
            borderWidth: 1,
            callbacks: {
              label: (ctx: any) => {
                const m = activeMetric.current;
                return ` ${ctx.dataset.label}: ${ctx.raw}${m === "attrition" || m === "execution" || m === "founder" ? (m === "attrition" ? " %" : m === "execution" ? " %" : "") : m === "decision" ? " days" : " idx"}`;
              },
            },
          },
        },
        scales: {
          x: { grid: { color: "rgba(0,0,0,.04)" }, ticks: { font: { family: "Outfit", size: 11 }, color: "#6b6660" } },
          y: {
            grid: { color: "rgba(0,0,0,.04)" },
            ticks: { font: { family: "Outfit", size: 11 }, color: "#6b6660" },
            title: { display: true, text: d.ylabel, font: { family: "Outfit", size: 10 }, color: "#c2bfba" },
          },
        },
      },
    });
    chart.current = instance;
    return () => {
      instance.destroy();
      chart.current = null;
    };
  }, [ready]);

  function switchChart(metric: Metric) {
    activeMetric.current = metric;
    setActive(metric);
    const benchChart = chart.current;
    if (!benchChart) return; // old script threw here if Chart.js had not loaded yet
    const d = chartData[metric];
    benchChart.data.datasets[0].data = d.origennt;
    benchChart.data.datasets[1].data = d.peer;
    benchChart.options.scales.y.title.text = d.ylabel;
    benchChart.update("active");
  }

  return (
    <>
      <div className="chart-tabs">
        {TABS.map(([metric, label], i) => (
          <Fragment key={metric}>
            {i > 0 && " "}
            <button className={`ctab${active === metric ? " active" : ""}`} onClick={() => switchChart(metric)}>
              {label}
            </button>
          </Fragment>
        ))}
      </div>
      <div className="chart-canvas-wrap">
        <canvas id="benchmarkChart" height="340" ref={canvas}></canvas>
      </div>
    </>
  );
}
