// SIGNATURE FRAMEWORK
export default function Framework() {
  return (
    <section className="section dark" id="orx-framework">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="orx-section-number">06 / THE ORIGENNT GRID</div>
            <h2 style={{ marginTop: "18px" }}>
              See the business
              <br />
              as a connected system.
            </h2>
          </div>
          <p className="section-intro">
            A proprietary visual language for connecting strategy, organisation, workforce, operations, technology and
            execution.
          </p>
        </div>
        <div className="orx-framework reveal">
          <div className="panel">
            <div className="section-kicker">Operating architecture</div>
            <h3
              className="orx-grid-panel-title"
              style={{
                color: "#171717 !important",
                fontFamily: "Inter,Arial,sans-serif",
                fontSize: "clamp(28px,2.5vw,38px)",
                fontWeight: "750",
                letterSpacing: "-.045em",
                lineHeight: "1.08",
                margin: "18px 0 0",
                maxWidth: "460px",
              }}
            >
              Structure before acceleration.
            </h3>
            <div className="orx-stack">
              <div className="orx-node">
                <span>STRATEGY</span>
                <span>01</span>
              </div>
              <div className="orx-node">
                <span>ORGANISATION</span>
                <span>02</span>
              </div>
              <div className="orx-node">
                <span>WORKFORCE</span>
                <span>03</span>
              </div>
              <div className="orx-node">
                <span>OPERATIONS</span>
                <span>04</span>
              </div>
              <div className="orx-node">
                <span>TECHNOLOGY</span>
                <span>05</span>
              </div>
              <div className="orx-node">
                <span>EXECUTION</span>
                <span>06</span>
              </div>
            </div>
          </div>
          <div className="panel dark">
            <div className="section-kicker">ORIGENNT principle</div>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "42px", lineHeight: "1", margin: "10px 0 0" }}>
              Design the system.
              <br />
              Then improve the system.
            </h3>
            <p style={{ marginTop: "26px", maxWidth: "430px", lineHeight: "1.75", color: "rgba(255,255,255,.64)" }}>
              Consulting is not the delivery of isolated answers. It is the design of a more coherent way for an
              organisation to make decisions, deploy resources and execute.
            </p>
            <div
              style={{
                marginTop: "45px",
                color: "#fff",
                font: "700 10px ui-monospace,SFMono-Regular,Menlo,monospace",
                letterSpacing: ".14em",
              }}
            >
              ORIGENNT / MANAGEMENT CONSULTING / EXECUTION
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
