// ENGAGEMENT AREAS + NEXT STEPS
export default function EnquiryContext() {
  return (
    <aside className="enquiry-context">
      <section className="contact-panel engagement-panel" id="engagements">
        <h3>Choose a starting point</h3>
        <h2>What does your organisation need to move forward?</h2>
        <p>
          Select the closest area in the form. If the need crosses several functions, choose “Not sure yet” and explain
          the situation.
        </p>
        <div className="engagement-list">
          <div className="engagement-item">
            <span>01</span>
            <div>
              <strong>{"Strategy & Transformation"}</strong>
              <small>Direction, business models and change priorities</small>
            </div>
          </div>
          <div className="engagement-item">
            <span>02</span>
            <div>
              <strong>{"Organisation & Leadership"}</strong>
              <small>Structure, roles, people and capability</small>
            </div>
          </div>
          <div className="engagement-item">
            <span>03</span>
            <div>
              <strong>{"Operations & Performance"}</strong>
              <small>Processes, controls, delivery and efficiency</small>
            </div>
          </div>
          <div className="engagement-item">
            <span>04</span>
            <div>
              <strong>{"Growth & Commercial"}</strong>
              <small>Market development, sales systems and partnerships</small>
            </div>
          </div>
          <div className="engagement-item">
            <span>05</span>
            <div>
              <strong>{"Digital, AI & Intelligence"}</strong>
              <small>Automation, analytics and business systems</small>
            </div>
          </div>
          <div className="engagement-item">
            <span>06</span>
            <div>
              <strong>{"Risk, Governance & Compliance"}</strong>
              <small>Governance, process discipline and readiness</small>
            </div>
          </div>
          <div className="engagement-item">
            <span>07</span>
            <div>
              <strong>ORISSON — Implementation</strong>
              <small>Execution support, coordination and delivery</small>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-panel next-steps-panel" id="next-steps">
        <h3>After you submit</h3>
        <h2>A considered next step.</h2>
        <div className="next-step-row">
          <span>01</span>
          <div>
            <strong>We review the context</strong>
            <p>Your objective, requirements and operating situation.</p>
          </div>
        </div>
        <div className="next-step-row">
          <span>02</span>
          <div>
            <strong>We identify the right pathway</strong>
            <p>We assess the most relevant area of support.</p>
          </div>
        </div>
        <div className="next-step-row">
          <span>03</span>
          <div>
            <strong>We discuss scope</strong>
            <p>If there is a fit, we follow up to clarify scope and next steps.</p>
          </div>
        </div>
        <a
          className="enquiry-calendar-link"
          href="https://calendar.app.google/8yS8SiurKTCUzAN58"
          rel="noopener noreferrer"
          target="_blank"
        >
          <span>Prefer to book directly?</span>
          <strong>Book a call ↗</strong>
        </a>
      </section>
    </aside>
  );
}
