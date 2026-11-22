// HERO (slides + tabs are animated by PartnerEffects)
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="partner-hero-title">
      <div className="hero-slideshow" aria-hidden="true">
        <div className="hero-slide hero-slide-1 active"></div>
        <div className="hero-slide hero-slide-2"></div>
        <div className="hero-slide hero-slide-3"></div>
      </div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">ORIGENNT B2B PARTNER PROGRAMME</div>
          <h1 id="partner-hero-title">
            Partnership with Purpose.
            <br />
            <span>Growth Through Collaboration.</span>
          </h1>
          <p>
            We bring organisations together to combine capabilities, expand markets and create measurable mutual value
            through commercial collaboration, strategic alliances and venture development.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#apply">
              Apply for Partnership <span aria-hidden="true">↗</span>
            </a>
            <a className="ghost-button" href="#pathways">
              Explore Collaboration Models <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
      <div className="hero-meta">
        <div className="container hero-meta-inner">
          <div className="hero-tabs">
            <span className="hero-tab active">Commercial</span>
            <span className="hero-tab">Strategic Alliance</span>
            <span className="hero-tab">Venture Development</span>
          </div>
          <div className="scroll-cue">
            <span>Scroll to explore</span>
            <span>↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
