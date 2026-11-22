import Counter from "../Counter";

// WHO IT'S FOR
export default function WhoItsFor() {
  return (
    <>
      <section className="fc-section" id="who-its-for">
        <div className="container">
          <div className="fc-audience-grid">
            <div>
              <div className="fc-kicker">Who belongs in the room</div>
              <h2>A room for people building what comes next.</h2>
              <p className="fc-intro" style={{ marginTop: "22px" }}>
                The Circle is designed for people carrying real responsibility for a business, a team or an
                organisation—and who value thoughtful discussion over exchanging business cards.
              </p>
              <div className="fc-audience-list">
                <article className="fc-audience-item">
                  <span data-fc-counter-prepared="true">
                    <Counter target={1} pad={2} duration={780} className="fc-index-counter" />
                  </span>
                  <div>
                    <h3>Founders and entrepreneurs</h3>
                    <p>
                      People building, validating or scaling a business and navigating decisions that come with growth.
                    </p>
                  </div>
                </article>
                <article className="fc-audience-item">
                  <span data-fc-counter-prepared="true">
                    <Counter target={2} pad={2} duration={780} className="fc-index-counter" />
                  </span>
                  <div>
                    <h3>Business owners and SME leaders</h3>
                    <p>Leaders responsible for customers, teams, operations, profitability and long-term direction.</p>
                  </div>
                </article>
                <article className="fc-audience-item">
                  <span data-fc-counter-prepared="true">
                    <Counter target={3} pad={2} duration={780} className="fc-index-counter" />
                  </span>
                  <div>
                    <h3>Senior professionals and decision-makers</h3>
                    <p>
                      People who bring useful operating experience, informed questions and a willingness to learn from
                      peers.
                    </p>
                  </div>
                </article>
              </div>
            </div>
            <div className="fc-audience-image">
              <img
                alt="Business leaders collaborating in a focused meeting"
                loading="lazy"
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
              />
              <div className="fc-image-label">Curated people · Meaningful exchange</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
