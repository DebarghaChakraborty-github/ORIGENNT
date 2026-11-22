// METHODOLOGY
export default function Methodology() {
  return (
    <section className="section" id="methodology">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">{"Methodology & safeguards"}</div>
            <h2>
              Intelligence without
              <br />
              <span style={{ color: "var(--red)" }}>false precision.</span>
            </h2>
            <p className="section-intro">
              The Global Consulting Index combines company readiness, industry comparisons and market context, but keeps
              these evidence types distinct.
            </p>
          </div>
        </div>
        <div className="gci-method-grid">
          <article>
            <b>01</b>
            <h3>Readiness score</h3>
            <p>
              Based on the six dimensions and answers supplied by the company. Marked as self-reported until validated.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Industry comparison</h3>
            <p>
              Requires a defined peer group, metric definitions, comparable periods, sample size and source coverage.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>National / global context</h3>
            <p>
              Uses official country and SME datasets to explain the business environment, not to infer undisclosed
              company performance.
            </p>
          </article>
          <article>
            <b>04</b>
            <h3>AI synthesis</h3>
            <p>
              AI can summarise evidence, identify patterns and recommend questions. It must not invent facts, citations,
              financials or percentiles.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
