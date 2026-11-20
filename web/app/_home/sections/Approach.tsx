// APPROACH
export default function Approach() {
  return (
    <section className="section" id="approach">
      <div className="container">
        <div className="model-wrap">
          <div className="model-copy reveal">
            <div className="section-kicker">Our operating model</div>
            <h2>
              Diagnose.
              <br />
              Design.
              <br />
              Enable.
              <br />
              <span style={{ color: "var(--red)" }}>Optimize.</span>
            </h2>
            <p className="section-intro">
              {" "}
              We move from diagnosis to design, then build the capabilities and operating disciplines required to make
              improvement measurable and repeatable.{" "}
            </p>
            <a className="primary-button" href="#pillars" style={{ display: "inline-block", marginTop: "25px" }}>
              Explore the Structure →
            </a>
          </div>
          <div className="model-cycle reveal delay-2">
            <div className="cycle-ring"></div>
            <div className="cycle-center">
              <div>
                <strong>
                  Operating
                  <br />
                  Model
                </strong>
                <small>CONTINUOUS IMPROVEMENT</small>
              </div>
            </div>
            <div className="cycle-node node-1 neo">
              <strong>Diagnose</strong> <small>Assess current systems and identify gaps.</small>
            </div>
            <div className="cycle-node node-2 neo">
              <strong>Design</strong> <small>Create structured frameworks, workflows and systems.</small>
            </div>
            <div className="cycle-node node-3 neo">
              <strong>Enable</strong> <small>Implement solutions and activate operational systems.</small>
            </div>
            <div className="cycle-node node-4 neo">
              <strong>Optimize</strong> <small>Monitor performance and refine processes.</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
