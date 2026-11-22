"use client";

import { useEffect, useState } from "react";
import { useExternalScript } from "@/lib/use-external-script";

/*
 * The four Chart.js charts of web_digital.html (#pieChart1-3, #barChart1), created the first time #charts is
 * 20% visible — initCharts() from the old inline script, word for word. Charts are destroyed on unmount.
 * Renders nothing.
 */

/* eslint-disable @typescript-eslint/no-explicit-any -- Chart.js is a CDN global without types here */
type ChartCtor = new (ctx: HTMLCanvasElement, cfg: any) => { destroy: () => void };

function initCharts(Chart: ChartCtor) {
  const charts: { destroy: () => void }[] = [];
  const chartDefs = [
    {
      id: "pieChart1",
      type: "doughnut",
      labels: ["Organic Search", "Direct / Referral", "Social Media", "Paid Ads"],
      data: [42, 28, 18, 12],
      colors: ["#CC2229", "#c9a84c", "#0d6b5e", "#2563eb"],
    },
    {
      id: "pieChart2",
      type: "doughnut",
      labels: ["Digital Leads", "Existing Clients", "Referrals", "Offline"],
      data: [55, 25, 12, 8],
      colors: ["#CC2229", "#c9a84c", "#0d6b5e", "#e07b20"],
    },
    {
      id: "pieChart3",
      type: "doughnut",
      labels: ["Business Websites", "E-Commerce", "AI Automation", "Add-ons & SEO"],
      data: [38, 32, 18, 12],
      colors: ["#CC2229", "#c9a84c", "#0d6b5e", "#2563eb"],
    },
  ];

  chartDefs.forEach((def) => {
    const ctx = document.getElementById(def.id) as HTMLCanvasElement | null;
    if (!ctx) return;
    charts.push(
      new Chart(ctx, {
        type: "doughnut",
        data: {
          labels: def.labels,
          datasets: [
            {
              data: def.data,
              backgroundColor: def.colors,
              borderWidth: 0,
              hoverOffset: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          cutout: "65%",
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                color: "#6b6660",
                font: { family: "'Outfit', sans-serif", size: 10 },
                padding: 10,
                boxWidth: 10,
                boxHeight: 10,
              },
            },
            tooltip: {
              callbacks: {
                label: (ctx: any) => ` ${ctx.label}: ${ctx.parsed}%`,
              },
            },
          },
        },
      }),
    );
  });

  // Bar chart
  const barCtx = document.getElementById("barChart1") as HTMLCanvasElement | null;
  if (barCtx) {
    charts.push(
      new Chart(barCtx, {
        type: "bar",
        data: {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          datasets: [
            {
              label: "After ORIGENNT",
              data: [38, 52, 61, 74, 82, 95, 104, 118, 126, 138, 145, 162],
              backgroundColor: "#CC2229",
              borderRadius: 2,
            },
            {
              label: "Before ORIGENNT",
              data: [18, 22, 19, 24, 21, 26, 23, 28, 25, 27, 24, 30],
              backgroundColor: "rgba(255,255,255,0.15)",
              borderRadius: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: {
                color: "rgba(255,255,255,0.5)",
                font: { family: "'Outfit', sans-serif", size: 11 },
                boxWidth: 12,
              },
            },
            tooltip: {
              callbacks: {
                label: (ctx: any) => ` ${ctx.dataset.label}: ${ctx.parsed.y} leads`,
              },
            },
          },
          scales: {
            x: {
              ticks: { color: "rgba(255,255,255,0.4)", font: { size: 10, family: "'Outfit', sans-serif" } },
              grid: { color: "rgba(255,255,255,0.04)" },
            },
            y: {
              ticks: { color: "rgba(255,255,255,0.4)", font: { size: 10, family: "'Outfit', sans-serif" } },
              grid: { color: "rgba(255,255,255,0.06)" },
            },
          },
        },
      }),
    );
  }
  return charts;
}

export default function Charts() {
  const ready = useExternalScript("https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const chartsSection = document.getElementById("charts");
    if (!chartsSection) return;
    const chartObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            chartObs.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );
    chartObs.observe(chartsSection);
    return () => chartObs.disconnect();
  }, []);

  useEffect(() => {
    if (!ready || !visible) return;
    const charts = initCharts((window as unknown as { Chart: ChartCtor }).Chart);
    return () => charts.forEach((c) => c.destroy());
  }, [ready, visible]);

  return null;
}
