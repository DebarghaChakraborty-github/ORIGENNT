// VENTURE & CAPITAL
export default function Capital() {
  return (
    <section className="section paper" id="capital">
      <div className="container">
        <div className="neo capital-band">
          <div>
            <div className="section-kicker">{"Capital & venture collaboration"}</div>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(36px,4.5vw,60px)",
                lineHeight: "1.02",
                fontWeight: "500",
                margin: "0 0 18px",
              }}
            >
              For organisations looking to build what comes next.
            </h2>
            <p style={{ maxWidth: "760px", color: "var(--muted)", fontSize: "15px", lineHeight: "1.75" }}>
              ORIGENNT welcomes relevant discussions with established organisations and potential capital or venture
              collaborators where there is a credible business case. Any investment, ownership, profit-sharing, IP,
              governance or joint-venture structure is subject to separate due diligence, approvals and written
              agreements.
            </p>
            <p className="fineprint">
              This page is not an offer to sell securities or a promise of returns, funding, equity or investment
              access.
            </p>
          </div>
          <a className="primary-button" href="#apply" data-pathway="Venture / Joint Development Discussion">
            Start a venture discussion ↗
          </a>
        </div>
      </div>
    </section>
  );
}
