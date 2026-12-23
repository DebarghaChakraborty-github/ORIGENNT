// MARKETS — national + international data
export default function Markets() {
  return (
    <section className="section" id="markets">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">National + international data</div>
            <h2>
              Built on evidence
              <br />
              from credible sources.
            </h2>
            <p className="section-intro">
              The research layer should use public and official data first, then add company filings and reliable market
              sources. Every material finding must link to its source and reference period.
            </p>
          </div>
        </div>
        <div className="gci-source-grid">
          <a
            className="gci-source"
            href="https://www.enterprisesurveys.org/en/enterprise-research"
            target="_blank"
            rel="noopener"
          >
            <span>WORLD BANK GROUP</span>
            <h3>Enterprise Surveys</h3>
            <p>
              Firm-level and country evidence on business environment, access to finance, competition, innovation and
              performance.
            </p>
            <b>Open source ↗</b>
          </a>{" "}
          <a
            className="gci-source"
            href="https://www.oecd.org/en/data/dashboards/oecd-data-lake-on-smes-and-entrepreneurship.html"
            target="_blank"
            rel="noopener"
          >
            <span>OECD</span>
            <h3>{"SME & Entrepreneurship Data Lake"}</h3>
            <p>Internationally comparable SME performance, business conditions and policy indicators.</p>
            <b>Open source ↗</b>
          </a>{" "}
          <a className="gci-source" href="https://www.worldbank.org/en/businessready" target="_blank" rel="noopener">
            <span>WORLD BANK GROUP</span>
            <h3>Business Ready (B-READY)</h3>
            <p>
              Country-level business environment and regulatory-operational conditions. Not a company-level performance
              rank.
            </p>
            <b>Open source ↗</b>
          </a>{" "}
          <a className="gci-source" href="https://data.worldbank.org/" target="_blank" rel="noopener">
            <span>WORLD BANK</span>
            <h3>World Development Indicators</h3>
            <p>Macroeconomic and development context for cross-country comparisons.</p>
            <b>Open source ↗</b>
          </a>{" "}
          <a className="gci-source" href="https://www.mca.gov.in/" target="_blank" rel="noopener">
            <span>INDIA / MCA</span>
            <h3>Corporate filings</h3>
            <p>
              Where accessible, use official company filings and disclosed financial information for entity-level
              verification.
            </p>
            <b>Open source ↗</b>
          </a>{" "}
          <a className="gci-source" href="https://www.sec.gov/edgar/search/" target="_blank" rel="noopener">
            <span>UNITED STATES / SEC</span>
            <h3>EDGAR company filings</h3>
            <p>Public-company filings and financial disclosures for eligible US reporting entities.</p>
            <b>Open source ↗</b>
          </a>
        </div>
        <p className="gci-source-note">
          Source availability varies by market, company type and disclosure obligations. UAE and other international
          company records must be matched to the relevant free-zone, regulator or national registry; no single public
          source covers every private company worldwide.
        </p>
      </div>
    </section>
  );
}
