// CORE STRUCTURE
export default function Pillars() {
  return (
    <section className="section paper core-structure-v2" id="pillars">
      <div className="container">
        <div className="core-v2-head reveal">
          <div>
            <div className="section-kicker">Our core structure</div>
            <h2>
              Three pillars.
              <br />
              <em>One integrated system.</em>
            </h2>
          </div>
          <div className="core-v2-intro">
            <p>
              The ORIGENNT model connects how a business is structured, how its people operate and how execution is
              carried through the organisation.
            </p>
            <span className="core-v2-note">STRUCTURE → CAPABILITY → EXECUTION</span>
          </div>
        </div>
        <div className="core-v2-grid">
          <article className="core-v2-card reveal">
            <div
              className="core-v2-media"
              style={{
                "--core-image":
                  "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=88')",
              }}
            >
              <div className="core-v2-media-shade"></div>
              <span className="core-v2-index">01</span> <span className="core-v2-media-label">STRUCTURE</span>
            </div>
            <div className="core-v2-body">
              <div className="core-v2-icon">⌘</div>
              <h3>Operations Architecture</h3>
              <p>
                Structure the systems through which work moves across the business — from workflow to governance and
                operating rhythm.
              </p>
              <div className="core-v2-tags">
                <span>Workflow design</span>
                <span>Process standards</span>
                <span>Platform alignment</span>
                <span>Operating systems</span>
              </div>
            </div>
          </article>
          <article className="core-v2-card reveal delay-1">
            <div
              className="core-v2-media"
              style={{
                "--core-image":
                  "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=88')",
              }}
            >
              <div className="core-v2-media-shade"></div>
              <span className="core-v2-index">02</span> <span className="core-v2-media-label">CAPABILITY</span>
            </div>
            <div className="core-v2-body">
              <div className="core-v2-icon">◎</div>
              <h3>Workforce Strategy</h3>
              <p>
                Design the roles, hiring systems and capability architecture required to support the way the
                organisation needs to operate.
              </p>
              <div className="core-v2-tags">
                <span>Role structuring</span>
                <span>Hiring systems</span>
                <span>Evaluation frameworks</span>
                <span>Workforce architecture</span>
              </div>
            </div>
          </article>
          <article className="core-v2-card reveal delay-2">
            <div
              className="core-v2-media"
              style={{
                "--core-image":
                  "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=88')",
              }}
            >
              <div className="core-v2-media-shade"></div>
              <span className="core-v2-index">03</span> <span className="core-v2-media-label">EXECUTION</span>
            </div>
            <div className="core-v2-body">
              <div className="core-v2-icon">↗</div>
              <h3>Execution Enablement</h3>
              <p>
                Connect systems, technology and performance visibility so strategy can move through the organisation and
                into action.
              </p>
              <div className="core-v2-tags">
                <span>Ecosystem coordination</span>
                <span>Platform integration</span>
                <span>Performance tracking</span>
                <span>Execution models</span>
              </div>
            </div>
          </article>
        </div>
        <div className="core-v2-flow reveal" aria-label="Integrated ORIGENNT operating logic">
          <div>
            <span>01</span>
            <strong>STRUCTURE</strong>
            <small>How the business is designed</small>
          </div>
          <i></i>
          <div>
            <span>02</span>
            <strong>CAPABILITY</strong>
            <small>How people and systems perform</small>
          </div>
          <i></i>
          <div>
            <span>03</span>
            <strong>EXECUTION</strong>
            <small>How the organisation delivers</small>
          </div>
        </div>
      </div>
    </section>
  );
}
