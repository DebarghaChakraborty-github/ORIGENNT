"use client";

import { useGci } from "./GciContext";
import { dims, gciChartColors, scaleLabels } from "./gciData";

/** .gci-score-panel of #gci-results: score, pie chart, bars, "Open company research searches". */
export default function GciScorePanel() {
  const { score, scoreNote, pieVals, header, bars, openResearch } = useGci();

  // Old renderPie
  let pieBackground: string | undefined;
  let pieLabel = "Readiness score distribution not yet available";
  let pieTotal = "—";
  let legend = <span className="gci-pie-empty">Rate the dimensions to populate the chart.</span>;
  if (pieVals) {
    const valid = pieVals.map((v, i) => ({ v: Number(v) || 0, i })).filter((x) => x.v > 0);
    const total = valid.reduce((sum, x) => sum + x.v, 0);
    if (!total) {
      pieBackground = "conic-gradient(#e9e6e4 0 100%)";
    } else {
      let angle = 0;
      const stops: string[] = [];
      valid.forEach(({ v, i }) => {
        const end = angle + (v / total) * 100;
        stops.push(gciChartColors[i] + " " + angle.toFixed(2) + "% " + end.toFixed(2) + "%");
        angle = end;
      });
      pieBackground = "conic-gradient(" + stops.join(",") + ")";
      pieLabel = "Distribution of self-assessment points across " + valid.length + " rated dimensions";
      pieTotal = Math.round((total / (valid.length * 5)) * 100) + "%";
      legend = (
        <>
          {valid.map(({ v, i }) => (
            <span key={i}>
              <i style={{ background: gciChartColors[i] }}></i>
              {dims[i][0]}
              <b>{Math.round((v / total) * 100)}%</b>
            </span>
          ))}
        </>
      );
    }
  }

  const rated = header?.rated ?? 0;

  return (
    <div className="gci-score-panel neo">
      <div className="gci-panel-top">
        <span className="section-kicker">PRELIMINARY READINESS</span>
        <span className="gci-score-caption">Self-assessment</span>
      </div>
      <div className="gci-score-overview">
        <div>
          <div className="gci-score-display">
            <strong id="gciScore">{score ?? "—"}</strong>
            <span>/ 100</span>
          </div>
          <p id="gciScoreNote">
            {scoreNote ??
              "Complete the six-dimension self-assessment to calculate a preliminary score. This is not an industry percentile."}
          </p>
          <div className="gci-score-status" id="gciScoreStatus">
            {header ? (
              <>
                <span
                  className="gci-status-dot"
                  style={{ background: rated === 6 ? "#2b8a63" : rated ? "#c49a48" : "#aaa" }}
                ></span>{" "}
                {rated === 6 ? "All dimensions rated" : rated + " of 6 dimensions rated"}
              </>
            ) : (
              <>
                <span className="gci-status-dot"></span> Awaiting assessment
              </>
            )}
          </div>
        </div>
        <div className="gci-pie-wrap">
          <div
            className="gci-pie-chart"
            id="gciPieChart"
            role="img"
            aria-label={pieLabel}
            style={pieBackground ? { background: pieBackground } : undefined}
          >
            <span>
              <b id="gciPieTotal">{pieTotal}</b>
              <small>readiness</small>
            </span>
          </div>
          <div className="gci-pie-legend" id="gciPieLegend">
            {legend}
          </div>
        </div>
      </div>
      <div className="gci-score-bars" id="gciScoreBars">
        {bars === undefined ? (
          <div className="gci-empty-state">Your six dimensions will appear here after assessment.</div>
        ) : bars === "empty" ? (
          <div className="gci-empty-state">
            Use the six sliders below to score your current state. Unrated dimensions are excluded.
          </div>
        ) : (
          dims.map((d, i) => (
            <div className="gci-bar-row" key={d[0]}>
              <strong>{d[0]}</strong>
              <span>
                {bars[i]}/5 · {scaleLabels[bars[i]]}
              </span>
              <div className="gci-bar-track">
                <span style={{ width: bars[i] * 20 + "%" }}></span>
              </div>
            </div>
          ))
        )}
      </div>
      <button type="button" className="ghost-button gci-secondary-btn" id="gciOpenResearch" onClick={openResearch}>
        Open company research searches ↗
      </button>
    </div>
  );
}
