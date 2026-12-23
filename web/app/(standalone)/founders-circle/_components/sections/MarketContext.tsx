// BY DESIGN + MSME MARKET CONTEXT
export default function MarketContext() {
  return (
    <>
      <section aria-labelledby="fc-numbers-title" className="fc-section fc-numbers-section" id="market-context">
        <div className="container">
          <div className="fc-number-heading">
            <div>
              <div className="fc-kicker">The Circle, by design</div>
              <h2 id="fc-numbers-title">
                Small by design.
                <br />
                Built for depth.
              </h2>
            </div>
            <p className="fc-intro">
              These are the actual parameters of the experience—not promises of leads, revenue, introductions or
              business outcomes.
            </p>
          </div>
          <div aria-label="Founders’ Circle format facts" className="fc-design-metrics">
            <article className="fc-design-metric fc-reveal">
              <div className="fc-design-number">
                <span className="fc-market-count" data-count="10" data-decimals="0">
                  10
                </span>
              </div>
              <div className="fc-design-label">Selected participants max.</div>
              <p className="fc-design-note">A deliberately limited room for more focused discussion.</p>
            </article>
            <article className="fc-design-metric fc-reveal">
              <div className="fc-design-number">
                <span className="fc-market-count" data-count="2.5" data-decimals="1">
                  2.5
                </span>
                <em>hours</em>
              </div>
              <div className="fc-design-label">Scheduled session length</div>
              <p className="fc-design-note">Friday, 7:30–10:00 AM IST at ORIGENNT Conference Hall, Bhubaneswar.</p>
            </article>
            <article className="fc-design-metric fc-reveal">
              <div className="fc-design-number">
                <span className="fc-market-count" data-count="3" data-decimals="0" data-pad="2">
                  03
                </span>
              </div>
              <div className="fc-design-label">Conversation phases</div>
              <p className="fc-design-note">Connect, exchange perspectives, and leave with clarity.</p>
            </article>
            <article className="fc-design-metric fc-reveal">
              <div className="fc-design-number">
                <span className="fc-market-count" data-count="4" data-decimals="0" data-pad="2">
                  04
                </span>
              </div>
              <div className="fc-design-label">Experience pillars</div>
              <p className="fc-design-note">Perspective, connection, clarity and momentum.</p>
            </article>
          </div>
          <div className="fc-market-intro">
            <div>
              <div className="fc-kicker">India · MSME market context</div>
              <h3>Business decisions happen inside a market of enormous scale.</h3>
            </div>
            <p>
              India’s MSME sector plays a substantial role in output and trade. These indicators explain the economic
              context founders and business leaders operate in; they are not outcomes delivered by Founders’ Circle.
            </p>
          </div>
          <div aria-label="Official India MSME market indicators" className="fc-market-grid">
            <article className="fc-market-card fc-reveal" style={{ "--fc-market-bar": "31.1%" }}>
              <div className="fc-market-index">
                <span>01 / ECONOMIC SCALE</span>
                <span>GDP</span>
              </div>
              <div className="fc-market-value">
                <span className="fc-market-count" data-count="31.1" data-decimals="1">
                  31.1
                </span>
                <small>%</small>
              </div>
              <div className="fc-market-label">Contribution to India’s GDP</div>
              <p className="fc-market-description">MSME share reported in the Economic Survey 2025–26.</p>
              <div aria-hidden="true" className="fc-market-track">
                <span></span>
              </div>
            </article>
            <article className="fc-market-card fc-reveal" style={{ "--fc-market-bar": "35.4%" }}>
              <div className="fc-market-index">
                <span>02 / INDUSTRY</span>
                <span>OUTPUT</span>
              </div>
              <div className="fc-market-value">
                <span className="fc-market-count" data-count="35.4" data-decimals="1">
                  35.4
                </span>
                <small>%</small>
              </div>
              <div className="fc-market-label">Share of manufacturing output</div>
              <p className="fc-market-description">The sector’s reported contribution to manufacturing output.</p>
              <div aria-hidden="true" className="fc-market-track">
                <span></span>
              </div>
            </article>
            <article className="fc-market-card fc-reveal" style={{ "--fc-market-bar": "48.58%" }}>
              <div className="fc-market-index">
                <span>03 / GLOBAL TRADE</span>
                <span>EXPORTS</span>
              </div>
              <div className="fc-market-value">
                <span className="fc-market-count" data-count="48.58" data-decimals="2">
                  48.58
                </span>
                <small>%</small>
              </div>
              <div className="fc-market-label">Share of India’s exports</div>
              <p className="fc-market-description">MSME share of exports reported for FY 2024–25.</p>
              <div aria-hidden="true" className="fc-market-track">
                <span></span>
              </div>
            </article>
            <article className="fc-market-card fc-reveal" style={{ "--fc-market-bar": "100%" }}>
              <div className="fc-market-index">
                <span>04 / FORMALISATION</span>
                <span>REGISTRATIONS</span>
              </div>
              <div className="fc-market-value">
                <span className="fc-market-count" data-count="9.89" data-decimals="2">
                  9.89
                </span>
                <small>Cr</small>
              </div>
              <div className="fc-market-label">Combined Udyam + UAP registrations</div>
              <p className="fc-market-description">
                Ministry of MSME dashboard snapshot dated 19 October 2026; includes Udyam and Udyam Assist Platform.
              </p>
              <div aria-hidden="true" className="fc-market-track">
                <span></span>
              </div>
            </article>
          </div>
          <div className="fc-market-sources">
            <div>
              Sources:{" "}
              <a
                href="https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2219984&lang=2&reg=48"
                rel="noopener noreferrer"
                target="_blank"
              >
                Economic Survey 2025–26 summary · Press Information Bureau
              </a>{" "}
              ·{" "}
              <a href="https://dashboard.msme.gov.in/?form=mg0av3" rel="noopener noreferrer" target="_blank">
                Ministry of MSME dashboard
              </a>
              .
            </div>
            <div className="fc-market-caveat">
              Market indicators are shown with their source context and dates. They should not be interpreted as the
              Circle’s membership results or a forecast of individual business performance.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
