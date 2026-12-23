"use client";

import { useEffect } from "react";
import { useExternalScript } from "@/lib/use-external-script";

/*
 * Chart.js charts of web_digital_v2.html, created on window "load" as in the old script
 * (or as soon as Chart.js is ready if the page has already loaded), destroyed on unmount. Renders nothing.
 */

/* eslint-disable @typescript-eslint/no-explicit-any -- Chart.js is a CDN global without types here */
type ChartCtor = new (ctx: HTMLCanvasElement | null, cfg: any) => { destroy: () => void };

function initCharts(Chart: ChartCtor) {
  const charts: { destroy: () => void }[] = [];
  const cfg = (labels: string[], data: number[], colors: string[], type = "doughnut") => ({
    type,
    data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: "#f7f6f4" }] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { font: { size: 10, family: "Outfit" }, color: "#6b6660", padding: 10 } },
      },
    },
  });
  charts.push(
    new Chart(
      document.getElementById("pieChart1") as HTMLCanvasElement | null,
      cfg(
        ["Organic Search", "Direct", "Social", "Referral", "Paid"],
        [42, 22, 18, 10, 8],
        ["#CC2229", "#c9a84c", "#0d6b5e", "#2563eb", "#6b6660"],
      ),
    ),
  );
  charts.push(
    new Chart(
      document.getElementById("pieChart2") as HTMLCanvasElement | null,
      cfg(
        ["Online / Website", "Referral", "Repeat Business", "Events", "Other"],
        [55, 20, 15, 6, 4],
        ["#CC2229", "#c9a84c", "#0d6b5e", "#2563eb", "#c2bfba"],
      ),
    ),
  );
  charts.push(
    new Chart(
      document.getElementById("pieChart3") as HTMLCanvasElement | null,
      cfg(
        ["Corporate Sites", "E-Commerce", "AI Automation", "SaaS", "Landing Pages"],
        [34, 25, 18, 14, 9],
        ["#CC2229", "#c9a84c", "#0d6b5e", "#2563eb", "#c2bfba"],
      ),
    ),
  );
  charts.push(
    new Chart(document.getElementById("barChart1") as HTMLCanvasElement | null, {
      type: "bar",
      data: {
        labels: ["Mo 1", "Mo 2", "Mo 3", "Mo 4", "Mo 5", "Mo 6"],
        datasets: [
          {
            label: "Before ORIGENNT",
            data: [24, 26, 22, 28, 25, 27],
            backgroundColor: "rgba(107,102,96,.35)",
            borderRadius: 3,
          },
          { label: "After ORIGENNT", data: [31, 48, 67, 82, 91, 104], backgroundColor: "#CC2229", borderRadius: 3 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { font: { size: 10, family: "Outfit" }, color: "#6b6660" } } },
        scales: {
          y: { ticks: { color: "#6b6660", font: { size: 10 } }, grid: { color: "rgba(0,0,0,.05)" } },
          x: { ticks: { color: "#6b6660", font: { size: 10 } }, grid: { display: false } },
        },
      },
    }),
  );

  return charts;
}

export default function Charts() {
  const ready = useExternalScript("https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js");
  useEffect(() => {
    if (!ready) return;
    // Like the old page: build the charts only after window "load", once the grid has its final layout.
    // Created earlier, Chart.js sized the canvases wider than their cards and the 3-column grid stretched.
    let charts: { destroy: () => void }[] = [];
    const build = () => (charts = initCharts((window as unknown as { Chart: ChartCtor }).Chart));
    if (document.readyState === "complete") build();
    else window.addEventListener("load", build, { once: true });
    return () => {
      window.removeEventListener("load", build);
      charts.forEach((c) => c.destroy());
    };
  }, [ready]);
  return null;
}
