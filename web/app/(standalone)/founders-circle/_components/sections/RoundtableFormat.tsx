import Counter from "../Counter";

// SESSION FORMAT
export default function RoundtableFormat() {
  return (
    <>
      <section className="fc-section fc-section-paper" id="roundtable-format">
        <div className="container">
          <div className="fc-section-head">
            <div>
              <div className="fc-kicker">Inside a Founders’ Circle session</div>
              <h2>
                2.5 hours.
                <br />
                One focused room.
              </h2>
            </div>
            <p className="fc-intro">
              Friday morning roundtables are designed to make space for direct conversation, useful perspectives and
              connections that can continue beyond the room.
            </p>
          </div>
          <div className="fc-format-grid">
            <article className="fc-format-card">
              <div className="fc-format-content">
                <span className="fc-format-number" data-fc-counter-prepared="true">
                  <Counter target={1} pad={2} duration={850} className="fc-index-counter" />
                  {" · ARRIVE & CONNECT"}
                </span>
                <h3>Start with context.</h3>
                <p>
                  Meet the room, introduce your current focus and understand the mix of experience around the table.
                </p>
              </div>
            </article>
            <article className="fc-format-card">
              <div className="fc-format-content">
                <span className="fc-format-number" data-fc-counter-prepared="true">
                  <Counter target={2} pad={2} duration={850} className="fc-index-counter" />
                  {" · EXCHANGE PERSPECTIVES"}
                </span>
                <h3>Bring a real question.</h3>
                <p>
                  Discuss business challenges, decisions and lessons with peers who bring different operating
                  viewpoints.
                </p>
              </div>
            </article>
            <article className="fc-format-card">
              <div className="fc-format-content">
                <span className="fc-format-number" data-fc-counter-prepared="true">
                  <Counter target={3} pad={2} duration={850} className="fc-index-counter" />
                  {" · LEAVE WITH CLARITY"}
                </span>
                <h3>Continue the conversation.</h3>
                <p>Identify useful takeaways and relationships worth developing after the session.</p>
              </div>
            </article>
          </div>
          <div className="fc-format-note">
            <p>
              <strong>Session details</strong> Friday · 7:30–10:00 AM IST · ORIGENNT Conference Hall, Bhubaneswar.
              Maximum 10 selected participants per roundtable. Membership does not guarantee a seat at every session.
            </p>
            <strong>Focused by design</strong>
          </div>
        </div>
      </section>
    </>
  );
}
