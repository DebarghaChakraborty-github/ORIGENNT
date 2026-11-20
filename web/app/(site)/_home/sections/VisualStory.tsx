// VISUAL SPINE / CONNECTED EXPERIENCE
export default function VisualStory() {
  return (
    <section className="section visual-spine" id="visual-story">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">The operating context</div>
            <h2>
              Every business has a system.
              <br />
              <em>We make it visible.</em>
            </h2>
            <p className="section-intro">
              The visual language now follows the same journey as the consulting experience: context → diagnosis →
              design → enablement → execution.
            </p>
          </div>
          <div className="visual-marker">
            <i></i>
            <span>ORIGENNT / CONNECTED VIEW</span>
          </div>
        </div>
        <div className="photo-story reveal">
          <div className="photo-frame image-hover-panel">
            <span className="photo-index">01 / Context</span>{" "}
            <img
              loading="lazy"
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1500&q=84"
              alt="Contemporary business workspace and operating environment"
            />
            <div className="photo-caption">
              <strong>Where the business is.</strong>
              <span>Context before intervention</span>
            </div>
          </div>
          <div className="photo-copy">
            <div className="micro">01 / Diagnose</div>
            <h3>See the organisation before changing it.</h3>
            <p>
              Strategy, people, processes, technology and execution do not operate in isolation. ORIGENNT begins by
              understanding the relationships between them.
            </p>
            <ul className="line-list">
              <li>
                <span>Business structure</span>
                <span>01</span>
              </li>
              <li>
                <span>Operating model</span>
                <span>02</span>
              </li>
              <li>
                <span>Workforce system</span>
                <span>03</span>
              </li>
              <li>
                <span>{"Technology & data"}</span>
                <span>04</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="design-editorial reveal" aria-label="ORIGENNT design approach">
          <div className="design-copy">
            <div className="micro">02 / Design</div>
            <h3>Turn complexity into an operating architecture.</h3>
            <p>
              The answer is rarely another isolated initiative. It is a clearer model for how decisions, teams,
              workflows and systems connect.
            </p>
            <div className="design-principles">
              <div>
                <span>01</span>
                <strong>Structure</strong>
                <small>Clarify the decision layer.</small>
              </div>
              <div>
                <span>02</span>
                <strong>Connect</strong>
                <small>Link functions and workflows.</small>
              </div>
              <div>
                <span>03</span>
                <strong>Own</strong>
                <small>Define accountability.</small>
              </div>
              <div>
                <span>04</span>
                <strong>Execute</strong>
                <small>Build the path to action.</small>
              </div>
            </div>
          </div>
          <div className="design-collage">
            <figure className="design-main image-hover-panel">
              <span className="photo-index">02 / Design</span>{" "}
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1500&q=86"
                alt="Leadership team collaborating around a business decision"
              />
              <figcaption>
                <strong>How it connects.</strong>
                <span>Design before acceleration</span>
              </figcaption>
            </figure>
            <figure className="design-detail">
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=86"
                alt="Technology systems and infrastructure detail"
              />
              <figcaption>Systems</figcaption>
            </figure>
            <figure className="design-detail">
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=86"
                alt="Operational execution environment"
              />
              <figcaption>Execution</figcaption>
            </figure>
          </div>
        </div>
        <div className="design-bridge reveal">
          <div className="bridge-label">ORIGENNT / DESIGN LOGIC</div>
          <div className="bridge-flow">
            <span>Decision</span>
            <i></i>
            <span>Function</span>
            <i></i>
            <span>System</span>
            <i></i>
            <span>Execution</span>
          </div>
          <p>
            Design creates the connective tissue between what the business decides and what the business can actually
            execute.
          </p>
        </div>
      </div>
    </section>
  );
}
