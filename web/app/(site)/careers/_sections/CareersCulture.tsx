import CountUp from "../_components/CountUp";
// CULTURE
export default function CareersCulture() {
  return (
    <section className="orx-careers-culture" id="orx-careers-culture" aria-labelledby="orx-culture-title">
      <div className="orx-culture-orb orx-culture-orb-a" aria-hidden="true"></div>
      <div className="orx-culture-orb orx-culture-orb-b" aria-hidden="true"></div>
      <div className="orx-culture-inner">
        <div className="orx-culture-heading orx-reveal">
          <p className="orx-eyebrow">THE PEOPLE BEHIND THE PROGRESS</p>
          <h2 id="orx-culture-title">
            Bring your perspective.
            <br />
            <em>Build what comes next.</em>
          </h2>
          <p>
            ORIGENNT works across management consulting, people, growth and implementation. Different pathways let
            people contribute in different ways—with clear expectations, professional conduct and room to learn through
            real work.
          </p>
        </div>
        <div className="orx-culture-metrics orx-reveal" aria-label="Career pathways">
          <div className="orx-metric">
            <CountUp target={6} />
            <span>ways to contribute</span>
          </div>
          <div className="orx-metric">
            <CountUp target={4} />
            <span>clear process stages</span>
          </div>
          <div className="orx-metric">
            <CountUp target={1} />
            <span>professional standard</span>
          </div>
        </div>
        <div className="orx-culture-gallery orx-reveal" aria-label="People, cities and work in motion">
          <figure className="orx-gallery-card orx-gallery-tall">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
              alt="Contemporary professional workspace with natural light"
              loading="lazy"
            />
            <figcaption>
              <span>01</span>
              <strong>Make ideas useful.</strong>
              <small>From thinking to execution</small>
            </figcaption>
          </figure>
          <figure className="orx-gallery-card orx-gallery-wide">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85"
              alt="Colleagues collaborating around a table"
              loading="lazy"
            />
            <figcaption>
              <span>02</span>
              <strong>Work better together.</strong>
              <small>Contribution over titles</small>
            </figcaption>
          </figure>
          <figure className="orx-gallery-card orx-gallery-city">
            <img
              src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85"
              alt="City skyline at dusk, representing ambition and opportunity"
              loading="lazy"
            />
            <figcaption>
              <span>03</span>
              <strong>Think beyond today.</strong>
              <small>Local insight. Wider perspective.</small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
