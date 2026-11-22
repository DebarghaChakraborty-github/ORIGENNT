import FallbackImage from "../_components/FallbackImage";
// FIND YOUR PATHWAY
export default function PathwayFinder() {
  return (
    <section className="career-pathway-finder" id="find-your-pathway" aria-labelledby="pathway-finder-title">
      <div className="container">
        <div className="career-section-heading">
          <span className="career-overline">A PRACTICAL STARTING POINT</span>
          <h2 id="pathway-finder-title">
            Find the route that
            <br />
            <em>fits your next move.</em>
          </h2>
          <p>
            Choose based on the kind of contribution you want to make—not just the title. Each route has different
            expectations, commitments and commercial terms.
          </p>
        </div>
        <div className="career-finder-grid">
          <article className="career-finder-card">
            <div className="career-finder-photo">
              <FallbackImage
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85"
                alt="University campus and academic buildings"
                loading="lazy"
                fallback="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85"
              />
              <span className="career-finder-number">01</span>
            </div>
            <h3>I'm a student</h3>
            <p>Looking for structured exposure, learning and a practical starting point.</p>
            <div className="career-finder-actions">
              <a href="https://launchpad.origennt.com/" className="career-action-primary">
                Explore paid internships ↗
              </a>
              <button type="button" className="career-action-text" data-select-pathway="Campus Ambassador">
                Explore campus ambassador
              </button>
            </div>
          </article>
          <article className="career-finder-card">
            <div className="career-finder-photo">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
                alt="Independent professionals collaborating on project work"
                loading="lazy"
              />
              <span className="career-finder-number">02</span>
            </div>
            <h3>I work independently</h3>
            <p>I have a defined skill set and want to contribute to scoped client or internal projects.</p>
            <div className="career-finder-actions">
              <button type="button" className="career-action-primary" data-select-pathway="Freelancer / Specialist">
                Apply as a freelancer ↗
              </button>
              <button type="button" className="career-action-text" data-select-pathway="Freelancer / Specialist">
                What to prepare
              </button>
            </div>
          </article>
          <article className="career-finder-card">
            <div className="career-finder-photo">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85"
                alt="Professional network discussing business opportunities"
                loading="lazy"
              />
              <span className="career-finder-number">03</span>
            </div>
            <h3>I can open doors</h3>
            <p>I know relevant businesses or communities and want to introduce suitable opportunities.</p>
            <div className="career-finder-actions">
              <a href="/affiliates.html" className="career-action-primary">
                Affiliate partnerships ↗
              </a>
              <button type="button" className="career-action-text" data-select-pathway="Referral Partner">
                Discuss a referral pathway
              </button>
            </div>
          </article>
          <article className="career-finder-card">
            <div className="career-finder-photo">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85"
                alt="Modern professional office for career opportunities"
                loading="lazy"
              />
              <span className="career-finder-number">04</span>
            </div>
            <h3>I want a career role</h3>
            <p>I'm interested in an advertised or future role and can demonstrate relevant capability.</p>
            <div className="career-finder-actions">
              <button
                type="button"
                className="career-action-primary"
                data-select-pathway="Employment / Career Opportunity"
              >
                Submit a career profile ↗
              </button>
              <button type="button" className="career-action-text" data-select-pathway="Other / Open Application">
                Send an open application
              </button>
            </div>
          </article>
        </div>
        <p className="career-finder-note">
          Not sure yet? Submit an open application and explain your skills, availability and preferred kind of
          contribution. We will assess fit against actual requirements; an application is not a promise of selection.
        </p>
      </div>
    </section>
  );
}
