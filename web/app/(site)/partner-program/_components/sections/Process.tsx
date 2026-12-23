// PROCESS
export default function Process() {
  return (
    <section className="section dark" id="process">
      <div className="container">
        <div className="section-head process-head">
          <div>
            <div className="section-kicker">A transparent process</div>
            <h2>
              Structured at every stage.
              <br />
              Clear on every commitment.
            </h2>
          </div>
          <p className="section-intro">
            We evaluate strategic fit before defining the commercial relationship. Applications are free; fees,
            responsibilities and delivery terms are agreed individually before work begins.
          </p>
        </div>
        <div className="steps process-steps">
          <article className="step process-step">
            <div className="process-step-top">
              <b>01</b>
              <span>APPLICATION</span>
            </div>
            <h3>Submit credentials</h3>
            <p>Outline your organisation, capabilities, market presence and intended areas of collaboration.</p>
          </article>
          <article className="step process-step">
            <div className="process-step-top">
              <b>02</b>
              <span>DUE DILIGENCE</span>
            </div>
            <h3>Evaluate strategic fit</h3>
            <p>We review organisational standing, complementary capability, delivery capacity and potential value.</p>
          </article>
          <article className="step process-step">
            <div className="process-step-top">
              <b>03</b>
              <span>ALIGNMENT</span>
            </div>
            <h3>Define the opportunity</h3>
            <p>Both parties assess scope, client relevance, resource requirements, commercial viability and risks.</p>
          </article>
          <article className="step process-step">
            <div className="process-step-top">
              <b>04</b>
              <span>AGREEMENT</span>
            </div>
            <h3>Document the terms</h3>
            <p>
              Responsibilities, fees, margins, ownership, confidentiality and payment milestones are recorded in
              writing.
            </p>
          </article>
          <article className="step process-step">
            <div className="process-step-top">
              <b>05</b>
              <span>EXECUTION</span>
            </div>
            <h3>Deliver and review</h3>
            <p>
              Work begins against an agreed scope. Performance and mutual value determine whether collaboration expands.
            </p>
          </article>
        </div>
        <div className="process-principles">
          <article className="process-principle">
            <span className="process-principle-index">01 / COMMERCIAL GOVERNANCE</span>
            <h3>Economics agreed before commitment.</h3>
            <p>
              Each engagement is assessed against delivery cost, resource requirements, payment risk and expected
              contribution. Scope, acceptance criteria, responsibilities and commercial terms are approved before
              mobilisation.
            </p>
          </article>
          <article className="process-principle">
            <span className="process-principle-index">02 / PROFESSIONAL STANDARDS</span>
            <h3>Credibility earned through execution.</h3>
            <p>
              Admission does not guarantee leads, contracts, revenue, funding, equity, exclusivity or a particular
              partner tier. Recognition and progression depend on capability, conduct, delivery performance and
              documented mutual value.
            </p>
          </article>
        </div>
        <div className="process-visual-row">
          <figure className="process-photo">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=88"
              alt="Corporate professionals evaluating a potential business collaboration"
              loading="lazy"
            />
            <figcaption>
              <span>PARTNERSHIP IN PRACTICE</span>
              <strong>
                Capability aligned.
                <br />
                Commercially accountable.
              </strong>
            </figcaption>
          </figure>
          <div className="viability-chart" aria-labelledby="viability-title">
            <div className="viability-chart-head">
              <div>
                <span className="process-principle-index">COMMERCIAL DECISION FRAMEWORK</span>
                <h3 id="viability-title">What makes a collaboration viable?</h3>
              </div>
              <span className="chart-mark" aria-hidden="true">
                ↗
              </span>
            </div>
            <p className="viability-chart-intro">
              Every proposed engagement is reviewed against the same core dimensions before resources are committed.
              This is a decision framework, not a promise of approval or a published scoring model.
            </p>
            <div
              className="viability-bars"
              role="img"
              aria-label="Qualitative framework assessing strategic fit, defined scope, delivery economics, payment protection and measurable outcomes. Bar lengths are illustrative and do not represent scores or weights."
            >
              <div className="viability-bar-row">
                <span>Strategic fit</span>
                <div className="viability-bar-track">
                  <i style={{ "--bar": "92%" }}></i>
                </div>
                <b>01</b>
              </div>
              <div className="viability-bar-row">
                <span>{"Scope & accountability"}</span>
                <div className="viability-bar-track">
                  <i style={{ "--bar": "84%" }}></i>
                </div>
                <b>02</b>
              </div>
              <div className="viability-bar-row">
                <span>Delivery economics</span>
                <div className="viability-bar-track">
                  <i style={{ "--bar": "96%" }}></i>
                </div>
                <b>03</b>
              </div>
              <div className="viability-bar-row">
                <span>{"Payment & risk controls"}</span>
                <div className="viability-bar-track">
                  <i style={{ "--bar": "88%" }}></i>
                </div>
                <b>04</b>
              </div>
              <div className="viability-bar-row">
                <span>Measurable outcomes</span>
                <div className="viability-bar-track">
                  <i style={{ "--bar": "78%" }}></i>
                </div>
                <b>05</b>
              </div>
            </div>
            <div className="viability-chart-foot">
              <span>NO AUTOMATIC APPROVAL</span>
              <span>TERMS AGREED BEFORE MOBILISATION</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
