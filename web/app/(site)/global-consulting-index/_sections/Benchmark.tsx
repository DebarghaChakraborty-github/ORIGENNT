// BENCHMARK — industry intelligence
export default function Benchmark() {
  return (
    <section className="section paper" id="benchmark">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Industry intelligence</div>
            <h2>
              Compare the company.
              <br />
              <span style={{ color: "var(--red)" }}>Not just the score.</span>
            </h2>
            <p className="section-intro">
              A meaningful comparison needs matching sector definitions, company-size bands, country context and a clear
              reference period. The index separates company-specific evidence from broad market conditions.
            </p>
          </div>
          <div className="gci-side-caption">
            NO INVENTED PEER DATA.
            <br />
            NO UNSOURCED PERCENTILES.
          </div>
        </div>
        <div className="gci-benchmark-grid gci-benchmark-editorial">
          <article className="gci-benchmark-card gci-benchmark-photo-card">
            <div className="gci-benchmark-photo">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=88"
                alt="Real photograph of a modern commercial business district"
                loading="lazy"
                decoding="async"
              />
              <span className="gci-card-index">A / COMPANY</span>
              <span className="gci-photo-mark">01</span>
            </div>
            <div className="gci-benchmark-copy">
              <div className="gci-card-icon">⌕</div>
              <h3>Public company profile</h3>
              <p>
                Company websites, annual reports, regulatory filings, leadership disclosures, product footprint, hiring
                signals and credible news.
              </p>
              <small>OUTPUT / Sourced facts, unknowns and confidence labels.</small>
            </div>
          </article>
          <article className="gci-benchmark-card gci-benchmark-photo-card">
            <div className="gci-benchmark-photo">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=88"
                alt="Real photograph of a professional working with technology and industrial equipment"
                loading="lazy"
                decoding="async"
              />
              <span className="gci-card-index">B / INDUSTRY</span>
              <span className="gci-photo-mark">02</span>
            </div>
            <div className="gci-benchmark-copy">
              <div className="gci-card-icon">↗</div>
              <h3>Peer-group benchmark</h3>
              <p>
                Comparable firms selected by sector, geography, size and available metrics. Financial and operational
                comparisons appear only when data is genuinely comparable.
              </p>
              <small>OUTPUT / Peer range, sample size, metric definition and date — when verified.</small>
            </div>
          </article>
          <article className="gci-benchmark-card gci-benchmark-photo-card">
            <div className="gci-benchmark-photo">
              <img
                src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=88"
                alt="Real photograph of international shipping and global trade at a port"
                loading="lazy"
                decoding="async"
              />
              <span className="gci-card-index">C / MARKET</span>
              <span className="gci-photo-mark">03</span>
            </div>
            <div className="gci-benchmark-copy">
              <div className="gci-card-icon">◎</div>
              <h3>{"National & global context"}</h3>
              <p>
                Country-level business conditions, SME indicators, access to finance, innovation, skills and operating
                constraints from official datasets.
              </p>
              <small>OUTPUT / Market context, not a claim about an individual company.</small>
            </div>
          </article>
        </div>
        <div className="gci-compare-callout">
          <div>
            <div className="section-kicker">How comparisons are made</div>
            <h3>Like-for-like before league tables.</h3>
            <p>
              Revenue, headcount, productivity, growth and profitability must use matching definitions and periods. If
              the evidence is incomplete or non-comparable, the index reports a gap instead of fabricating a rank.
            </p>
          </div>
          <a
            className="ghost-button"
            href="#methodology"
            style={{ color: "#111", borderColor: "var(--line)", background: "#fff" }}
          >
            Review methodology →
          </a>
        </div>
      </div>
    </section>
  );
}
