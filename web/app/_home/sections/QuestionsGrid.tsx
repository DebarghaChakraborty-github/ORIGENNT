// BUSINESS QUESTIONS — EDITORIAL CONSULTING DEVICE
export default function QuestionsGrid() {
  return (
    <section className="section" id="orx-business-questions">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="orx-section-number">05 / BUSINESS QUESTIONS</div>
            <h2 style={{ marginTop: "18px" }}>
              The questions
              <br />
              behind the work.
            </h2>
          </div>
          <p className="section-intro">
            Leadership challenges rarely arrive as service categories. They arrive as decisions, constraints and
            questions. ORIGENNT starts there.
          </p>
        </div>
        <div className="orx-questions reveal">
          <a className="orx-question" href="#contact">
            <span className="qnum">01</span>
            <h3>How do we scale without creating operational complexity?</h3>
            <span className="qarrow">↗</span>
          </a>{" "}
          <a className="orx-question" href="#contact">
            <span className="qnum">02</span>
            <h3>Where is our operating model breaking?</h3>
            <span className="qarrow">↗</span>
          </a>{" "}
          <a className="orx-question" href="#contact">
            <span className="qnum">03</span>
            <h3>How should our workforce evolve with the business?</h3>
            <span className="qarrow">↗</span>
          </a>{" "}
          <a className="orx-question" href="#contact">
            <span className="qnum">04</span>
            <h3>Which processes should be redesigned, automated or governed?</h3>
            <span className="qarrow">↗</span>
          </a>{" "}
          <a className="orx-question" href="#contact">
            <span className="qnum">05</span>
            <h3>How do we turn strategy into disciplined execution?</h3>
            <span className="qarrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
