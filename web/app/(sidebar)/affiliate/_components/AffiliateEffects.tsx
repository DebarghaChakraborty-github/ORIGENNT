"use client";

import { useEffect } from "react";
import { useExternalScript } from "@/lib/use-external-script";

const CHART_JS = "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js";

type ChartInstance = { destroy: () => void };
type ChartCtor = new (ctx: CanvasRenderingContext2D, config: unknown) => ChartInstance;

/** Hero + impact charts, topnav scroll state and progress-bar reveals of the old affiliate.html. */
export default function AffiliateEffects() {
  const ready = useExternalScript(CHART_JS);

  useEffect(() => {
    if (!ready) return;
    const Chart = (window as unknown as { Chart: ChartCtor }).Chart;
    const made: ChartInstance[] = [];
    const hero = (document.getElementById("heroChart") as HTMLCanvasElement | null)?.getContext("2d");
    if (hero) {
      made.push(
        new Chart(hero, {
          type: "line",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            datasets: [
              {
                label: "Earnings (₹)",
                data: [1200, 1800, 2400, 2800, 3200, 3800, 4200, 4800, 5400, 6200, 7100, 8200],
                borderColor: "#CC2229",
                backgroundColor: "rgba(204,34,41,.06)",
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4,
                pointHoverBackgroundColor: "#CC2229",
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: {
                mode: "index",
                intersect: false,
                callbacks: { label: (v: { raw: number }) => "₹" + v.raw.toLocaleString("en-IN") },
              },
            },
            scales: {
              x: { grid: { display: false }, ticks: { font: { family: "DM Sans", size: 10 }, color: "#7a7a7a" } },
              y: {
                grid: { color: "rgba(0,0,0,.05)" },
                ticks: {
                  font: { family: "DM Sans", size: 10 },
                  color: "#7a7a7a",
                  callback: (v: number) => "₹" + v.toLocaleString("en-IN"),
                },
              },
            },
          },
        }),
      );
    }
    const impact = (document.getElementById("impactChart") as HTMLCanvasElement | null)?.getContext("2d");
    if (impact) {
      made.push(
        new Chart(impact, {
          type: "bar",
          data: {
            labels: [
              "Q1 2025",
              "Q2 2025",
              "Q3 2025",
              "Q4 2025",
              "Q1 2026",
              "Q2 2026",
              "Q3 2026 (Proj)",
              "Q4 2026 (Proj)",
            ],
            datasets: [
              {
                label: "Affiliate Revenue (₹L)",
                data: [1.2, 2.8, 5.4, 8.9, 13.2, 18.5, 25.0, 33.0],
                backgroundColor: "rgba(204,34,41,.85)",
                borderRadius: 0,
                yAxisID: "y",
              },
              {
                label: "Direct Sales (₹L)",
                data: [3.8, 4.2, 5.0, 5.8, 6.4, 7.2, 8.0, 9.0],
                backgroundColor: "rgba(26,26,26,.7)",
                borderRadius: 0,
                yAxisID: "y",
              },
              {
                label: "Partner Network",
                data: [8, 22, 48, 80, 135, 210, 320, 450],
                type: "line",
                borderColor: "#c9a84c",
                backgroundColor: "rgba(201,168,76,.1)",
                borderWidth: 2,
                fill: false,
                tension: 0.4,
                pointRadius: 3,
                yAxisID: "y2",
              },
            ],
          },
          options: {
            responsive: true,
            interaction: { mode: "index", intersect: false },
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: (v: { dataset: { yAxisID: string; label: string }; raw: number }) => {
                    if (v.dataset.yAxisID === "y2") return "Partners: " + v.raw;
                    return v.dataset.label + ": ₹" + v.raw + "L";
                  },
                },
              },
            },
            scales: {
              x: { grid: { display: false }, ticks: { font: { family: "DM Sans", size: 10 }, color: "#7a7a7a" } },
              y: {
                grid: { color: "rgba(0,0,0,.05)" },
                position: "left",
                ticks: {
                  font: { family: "DM Sans", size: 10 },
                  color: "#7a7a7a",
                  callback: (v: number) => "₹" + v + "L",
                },
              },
              y2: {
                position: "right",
                grid: { display: false },
                ticks: { font: { family: "DM Sans", size: 10 }, color: "#c9a84c", callback: (v: number) => v + " pts" },
              },
            },
          },
        }),
      );
    }
    return () => made.forEach((c) => c.destroy());
  }, [ready]);

  useEffect(() => {
    // Topnav scroll
    const topnav = document.getElementById("topnav");
    const onScroll = () => topnav?.classList.toggle("scrolled", window.scrollY > 60);
    window.addEventListener("scroll", onScroll);

    // Progress bars fill when their .reveal block (threshold .1) enters view ("vis" itself is added by RevealObserver)
    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.querySelectorAll(".pb-fill").forEach((b) => b.classList.add("go"));
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => ro.observe(el));

    // Also trigger on the static stats
    const ro2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.querySelectorAll(".pb-fill").forEach((b) => b.classList.add("go"));
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".impact-right,.im-cell").forEach((el) => ro2.observe(el));

    // Stagger steps
    document.querySelectorAll<HTMLElement>(".step").forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.12}s`;
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      ro2.disconnect();
    };
  }, []);

  return null;
}
