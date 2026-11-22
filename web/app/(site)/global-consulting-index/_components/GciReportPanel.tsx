"use client";

import { useState } from "react";
import EvidenceWorkbook from "./EvidenceWorkbook";
import { useGci } from "./GciContext";
import { dimensionNotes, gciReportText, recommendationBank } from "./gciData";

/** Old gciActions(): the practical improvement plan from the three lowest self-ratings. */
function Actions({ vals }: { vals: number[] }) {
  const ranked = vals
    .map((v, i) => ({ v, i }))
    .filter((x) => x.v > 0)
    .sort((a, b) => a.v - b.v)
    .slice(0, 3);
  if (!ranked.length)
    return (
      <div className="gci-data-caveat">
        Rate at least one dimension to generate a practical improvement plan. These are diagnostic prompts, not verified
        audit findings.
      </div>
    );
  return (
    <section className="gci-ai-block">
      <h4>Practical improvement plan</h4>
      <p>
        Priorities are based only on your self-ratings. They are not rankings, external findings or AI-generated
        conclusions.
      </p>
      {ranked.map((x, n) => {
        const b = recommendationBank[x.i];
        return (
          <article className="gci-action-block" key={x.i}>
            <span className="gci-action-priority">
              {"Priority " +
                (n + 1) +
                " · " +
                (x.v <= 2 ? "Build the foundation" : x.v === 3 ? "Systemise next" : "Optimise")}
            </span>
            <h5>{b.title + " — " + x.v + "/5"}</h5>
            <p>{dimensionNotes[x.i]}</p>
            <ul>
              {b.actions.slice(0, x.v <= 2 ? 3 : 2).map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p>
              <strong>Evidence to collect:</strong> {b.evidence}
            </p>
          </article>
        );
      })}
      <div className="gci-data-caveat">
        Validate these prompts using documents, operating data and interviews. An unrated dimension is unknown, not
        weak.
      </div>
    </section>
  );
}

/** .gci-report-panel of #gci-results: report header, metrics, plan + workbook, research links, export. */
export default function GciReportPanel() {
  const { header, reportTitle, reportText, actionsVals, workbookKey, links } = useGci();
  const [copied, setCopied] = useState(false);

  function download() {
    const url = URL.createObjectURL(new Blob([gciReportText()], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "ORIGENNT-GCI-Diagnostic.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function copy() {
    const txt = gciReportText();
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const t = document.createElement("textarea");
      t.value = txt;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
  }

  return (
    <div className="gci-report-panel neo">
      <div className="gci-report-masthead">
        <div className="gci-report-brand">
          <span className="gci-report-monogram">O</span>
          <span>
            <b>ORIGENNT</b>
            <small>GLOBAL CONSULTING INDEX</small>
          </span>
        </div>
        <div className="gci-report-serial">
          <span>DIAGNOSTIC REPORT</span>
          <b>GCI / 01</b>
          <small id="gciReportDate">{header ? header.date : "PREVIEW · NOT YET GENERATED"}</small>
        </div>
      </div>
      <div className="gci-report-rule"></div>
      <div className="gci-panel-top">
        <span className="section-kicker">PUBLIC-SOURCE INTELLIGENCE</span>
        <span className="gci-evidence-tag">Evidence-led · No API</span>
      </div>
      <h3 id="gciReportTitle">{reportTitle ?? "Company diagnostic & intelligence brief."}</h3>
      <p id="gciReportText">
        {reportText ??
          "Complete the company profile and readiness assessment to assemble a structured report with a self-assessment summary, priority actions and targeted public-source research. No external findings are invented."}
      </p>
      <div className="gci-report-metrics" id="gciReportMetrics">
        {header ? (
          <>
            <div>
              <small>READINESS</small>
              <b>{header.score === null ? "—" : header.score + "/100"}</b>
              <span>Self-reported score</span>
            </div>
            <div>
              <small>DIMENSIONS</small>
              <b>{header.rated + " / 6"}</b>
              <span>Rated dimensions</span>
            </div>
            <div>
              <small>RESEARCH</small>
              <b>{header.research}</b>
              <span>Targeted public links</span>
            </div>
          </>
        ) : (
          <>
            <div>
              <small>READINESS</small>
              <b>—</b>
              <span>Awaiting ratings</span>
            </div>
            <div>
              <small>DIMENSIONS</small>
              <b>06</b>
              <span>Assessment framework</span>
            </div>
            <div>
              <small>EVIDENCE</small>
              <b>Open</b>
              <span>Source verification needed</span>
            </div>
          </>
        )}
      </div>
      <div className="gci-report-profile" id="gciReportProfile">
        <span className="gci-report-profile-label">REPORT SUBJECT</span>
        <b id="gciReportCompany">{header ? header.company : "Company name not entered"}</b>
        <span id="gciReportContext">{header ? header.context : "Industry · Market · Size will appear here"}</span>
      </div>
      <div id="gciStructuredResults" className="gci-structured-results">
        {actionsVals && (
          <>
            <Actions vals={actionsVals} />
            <EvidenceWorkbook key={workbookKey} />
          </>
        )}
      </div>
      <div className="gci-research-heading">
        <span>RESEARCH REGISTER</span>
        <small>Public links to verify</small>
      </div>
      <div id="gciResearchLinks" className="gci-research-links">
        {links === undefined ? (
          <span className="gci-empty-state">
            Research links will be generated from your selected company, industry and market.
          </span>
        ) : !links.length ? (
          <div className="gci-empty-state">Enter a company name and industry to generate research links.</div>
        ) : (
          links.map(([label, url]) => (
            <a className="gci-research-link" target="_blank" rel="noopener" href={url} key={label}>
              <span>{label}</span>
              <b>↗</b>
            </a>
          ))
        )}
      </div>
      <div className="gci-report-foot">
        <span>Claims require source, publication date, metric definition and confidence label.</span>
        <a href="#methodology">Methodology ↗</a>
      </div>
      <div className="gci-export-controls">
        <button type="button" className="ghost-button gci-secondary-btn" id="gciDownloadReport" onClick={download}>
          Download diagnostic report
        </button>
        <button type="button" className="ghost-button gci-secondary-btn" id="gciCopyReport" onClick={copy}>
          {copied ? "Copied" : "Copy report text"}
        </button>
      </div>
    </div>
  );
}
