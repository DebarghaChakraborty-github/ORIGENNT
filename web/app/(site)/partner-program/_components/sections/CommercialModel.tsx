// COMMERCIAL MODEL
export default function CommercialModel() {
  return (
    <section className="section paper commercial-editorial" id="commercial-model">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-kicker">Commercial framework</div>
            <h2>
              Clear terms.
              <br />
              Mutual economics.
            </h2>
          </div>
          <p className="section-intro">
            Each engagement is structured around measurable contribution, delivery responsibility and commercial
            viability. Terms are agreed individually, with no standard commission rate or mandatory joining fee.
          </p>
        </div>
        <div className="commercial-intro-line">
          <span className="commercial-red-rule"></span>
          <p>Commercial structures are selected to fit the work—not forced into a one-size-fits-all model.</p>
        </div>
        <div className="commercial-structure-grid">
          <article className="commercial-structure-card">
            <div className="commercial-card-photo">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Business professionals discussing a client introduction"
                loading="lazy"
              />
            </div>
            <div className="commercial-card-content">
              <span className="commercial-card-mark" aria-hidden="true">
                ↗
              </span>
              <div>
                <h3>Business introduction</h3>
                <p>For qualified introductions that result in an eligible client engagement.</p>
              </div>
              <div className="commercial-card-outcome">
                <span>Potential commercial structure</span>
                <strong>Referral commission on eligible collected revenue</strong>
              </div>
            </div>
          </article>
          <article className="commercial-structure-card">
            <div className="commercial-card-photo">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85"
                alt="Consultants reviewing a project plan and delivery documents"
                loading="lazy"
              />
            </div>
            <div className="commercial-card-content">
              <span className="commercial-card-mark" aria-hidden="true">
                ⌁
              </span>
              <div>
                <h3>{"Consulting & implementation"}</h3>
                <p>For defined specialist work, delivery ownership or project execution.</p>
              </div>
              <div className="commercial-card-outcome">
                <span>Potential commercial structure</span>
                <strong>Fixed fee, contracted service fee or milestone payments</strong>
              </div>
            </div>
          </article>
          <article className="commercial-structure-card">
            <div className="commercial-card-photo">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85"
                alt="Business development team planning a commercial strategy"
                loading="lazy"
              />
            </div>
            <div className="commercial-card-content">
              <span className="commercial-card-mark" aria-hidden="true">
                ↗
              </span>
              <div>
                <h3>Business development</h3>
                <p>For ongoing opportunity development with a documented contribution.</p>
              </div>
              <div className="commercial-card-outcome">
                <span>Potential commercial structure</span>
                <strong>Agreed commission or revenue share</strong>
              </div>
            </div>
          </article>
          <article className="commercial-structure-card">
            <div className="commercial-card-photo">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85"
                alt="Educational institution campus for institutional programmes"
                loading="lazy"
              />
            </div>
            <div className="commercial-card-content">
              <span className="commercial-card-mark" aria-hidden="true">
                ⌂
              </span>
              <div>
                <h3>Institutional programmes</h3>
                <p>For jointly delivered training, capability-building or institutional projects.</p>
              </div>
              <div className="commercial-card-outcome">
                <span>Potential commercial structure</span>
                <strong>Project-specific agreement with defined scope and acceptance criteria</strong>
              </div>
            </div>
          </article>
          <article className="commercial-structure-card">
            <div className="commercial-card-photo">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"
                alt="Technology and analytics workspace"
                loading="lazy"
              />
            </div>
            <div className="commercial-card-content">
              <span className="commercial-card-mark" aria-hidden="true">
                ◇
              </span>
              <div>
                <h3>{"Technology & research"}</h3>
                <p>For specialist platforms, research, analytics or technical capabilities.</p>
              </div>
              <div className="commercial-card-outcome">
                <span>Potential commercial structure</span>
                <strong>Service fee, licence or separately agreed collaboration terms</strong>
              </div>
            </div>
          </article>
        </div>
        <div className="commercial-partnership-feature">
          <div
            className="commercial-feature-image"
            role="img"
            aria-label="Corporate leaders collaborating on a business strategy"
          ></div>
          <div className="commercial-feature-copy">
            <span className="commercial-feature-kicker">BUILT AROUND CONTRIBUTION</span>
            <h3>
              One relationship.
              <br />
              <em>Clearly shared value.</em>
            </h3>
            <p>
              Every collaboration is shaped around the capabilities brought to the table, the work delivered and the
              outcomes both organisations set out to achieve.
            </p>
            <a href="#apply" className="commercial-feature-link">
              Explore a partnership <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="commercial-feature-signature">
            <span>ORIGENNT</span>
            <span>PARTNER NETWORK</span>
          </div>
        </div>
      </div>
    </section>
  );
}
