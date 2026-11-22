import Counter from "../Counter";

// THE CIRCLE + BENEFITS
export default function Circle() {
  return (
    <>
      <section className="fc-section fc-section-paper" id="circle">
        <div className="container">
          <div className="fc-section-head">
            <div>
              <div className="fc-kicker">A curated business community</div>
              <h2>
                Not another networking group.
                <br />A more intentional room.
              </h2>
            </div>
            <p className="fc-intro">
              ORIGENNT Founders’ Circle is built around focused business conversations, practical peer learning and the
              opportunity to exchange perspectives with people building and leading organisations.
            </p>
          </div>
          <div className="fc-perks-grid" id="benefits">
            <article className="fc-perk">
              <img
                alt="Founders in an engaged group conversation"
                className="fc-perk-photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85"
              />
              <div className="fc-perk-copy">
                <div className="fc-perk-index" data-fc-counter-prepared="true">
                  <Counter target={1} pad={2} duration={780} className="fc-index-counter" />
                </div>
                <h3>Focused founder conversations</h3>
                <p>Discuss business challenges, operating decisions and growth priorities in a small-group setting.</p>
              </div>
            </article>
            <article className="fc-perk">
              <img
                alt="Business team exchanging ideas around a table"
                className="fc-perk-photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85"
              />
              <div className="fc-perk-copy">
                <div className="fc-perk-index" data-fc-counter-prepared="true">
                  <Counter target={2} pad={2} duration={780} className="fc-index-counter" />
                </div>
                <h3>Peer learning</h3>
                <p>
                  Exchange experience and practical perspectives with entrepreneurs and professionals from different
                  business contexts.
                </p>
              </div>
            </article>
            <article className="fc-perk">
              <img
                alt="Professionals connecting over a shared meal"
                className="fc-perk-photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=85"
              />
              <div className="fc-perk-copy">
                <div className="fc-perk-index" data-fc-counter-prepared="true">
                  <Counter target={3} pad={2} duration={780} className="fc-index-counter" />
                </div>
                <h3>Meaningful connections</h3>
                <p>
                  Build professional relationships through purposeful discussion rather than high-volume, transactional
                  networking.
                </p>
              </div>
            </article>
            <article className="fc-perk">
              <img
                alt="Strategic planning documents and business discussion"
                className="fc-perk-photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85"
              />
              <div className="fc-perk-copy">
                <div className="fc-perk-index" data-fc-counter-prepared="true">
                  <Counter target={4} pad={2} duration={780} className="fc-index-counter" />
                </div>
                <h3>Strategic perspective</h3>
                <p>Explore questions around business direction, organisation, operations, people and implementation.</p>
              </div>
            </article>
            <article className="fc-perk">
              <img
                alt="Small group collaborating in a meeting"
                className="fc-perk-photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=85"
              />
              <div className="fc-perk-copy">
                <div className="fc-perk-index" data-fc-counter-prepared="true">
                  <Counter target={5} pad={2} duration={780} className="fc-index-counter" />
                </div>
                <h3>Small-group format</h3>
                <p>
                  Each roundtable is limited to a maximum of 10 selected participants to keep the discussion focused.
                </p>
              </div>
            </article>
            <article className="fc-perk">
              <img
                alt="Modern professional workspace"
                className="fc-perk-photo"
                loading="lazy"
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85"
              />
              <div className="fc-perk-copy">
                <div className="fc-perk-index" data-fc-counter-prepared="true">
                  <Counter target={6} pad={2} duration={780} className="fc-index-counter" />
                </div>
                <h3>Connected to ORIGENNT</h3>
                <p>
                  Discover ORIGENNT’s broader consulting and business implementation capabilities when your organisation
                  needs additional support.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
