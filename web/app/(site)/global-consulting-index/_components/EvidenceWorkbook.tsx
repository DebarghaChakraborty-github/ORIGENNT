"use client";

import { useRef, useState } from "react";

type Entry = { metric: string; company: string; peer: string; period: string; source: string; notes: string };
const EMPTY: Entry = { metric: "", company: "", peer: "", period: "", source: "", notes: "" };

/**
 * #gciEvidenceWorkbook — appended by the old script under the improvement plan (recreated empty each
 * time the results are rebuilt; the parent re-keys it). Manual evidence notes, nothing calculated.
 */
export default function EvidenceWorkbook() {
  const [fields, setFields] = useState<Entry>(EMPTY);
  const [entries, setEntries] = useState<Entry[]>([]);
  const metricRef = useRef<HTMLInputElement>(null);
  const set = (k: keyof Entry) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [k]: e.target.value }));

  function add() {
    const metric = fields.metric.trim();
    if (!metric) {
      metricRef.current?.focus();
      return;
    }
    setEntries((list) => [
      ...list,
      {
        metric,
        company: fields.company.trim(),
        peer: fields.peer.trim(),
        period: fields.period.trim(),
        source: fields.source.trim(),
        notes: fields.notes.trim(),
      },
    ]);
    setFields(EMPTY);
  }

  return (
    <section id="gciEvidenceWorkbook" className="gci-ai-block">
      <h4>Evidence workbook</h4>
      <p>Record published figures manually. No missing values are guessed and no peer position is calculated.</p>
      <div className="gci-evidence-workbook">
        <label>
          Metric name
          <input
            id="gciMetricName"
            ref={metricRef}
            placeholder="e.g. revenue per employee"
            value={fields.metric}
            onChange={set("metric")}
          />
        </label>
        <label>
          Company value
          <input id="gciMetricCompany" placeholder="Value and unit" value={fields.company} onChange={set("company")} />
        </label>
        <label>
          Published peer reference
          <input
            id="gciMetricPeer"
            placeholder="Value or range, if available"
            value={fields.peer}
            onChange={set("peer")}
          />
        </label>
        <label>
          Period and geography
          <input id="gciMetricPeriod" placeholder="e.g. FY2025, India" value={fields.period} onChange={set("period")} />
        </label>
        <label className="wide">
          Source URL
          <input
            id="gciMetricSource"
            type="url"
            placeholder="https:// official source"
            value={fields.source}
            onChange={set("source")}
          />
        </label>
        <label className="wide">
          Comparability notes
          <textarea
            id="gciMetricNotes"
            placeholder="Peer size, definition, sample, exclusions and limitations"
            value={fields.notes}
            onChange={set("notes")}
          ></textarea>
        </label>
        <div className="wide">
          <button type="button" className="ghost-button gci-secondary-btn" id="gciAddMetric" onClick={add}>
            Add evidence note
          </button>
        </div>
      </div>
      <div id="gciEvidenceEntries">
        {entries.map((e, i) => (
          <article className="gci-action-block" key={i}>
            <h5>{i + 1 + ". " + e.metric}</h5>
            <p>
              {"Company: " +
                (e.company || "Not supplied") +
                " · Peer: " +
                (e.peer || "Not supplied") +
                " · Period/market: " +
                (e.period || "Not supplied")}
            </p>
            <p>{e.notes || "No comparability notes"}</p>
            {e.source ? (
              <a target="_blank" rel="noopener" href={e.source}>
                Open source ↗
              </a>
            ) : (
              <small>Source URL not supplied</small>
            )}
          </article>
        ))}
      </div>
      <div className="gci-data-caveat">
        Compare only when metric definitions, units, reporting periods, company sizes and geographies are sufficiently
        aligned.
      </div>
    </section>
  );
}
