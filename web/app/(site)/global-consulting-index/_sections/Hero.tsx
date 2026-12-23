// HERO
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div aria-hidden="true" className="hero-slideshow">
        <div className="hero-slide hero-slide-1 active"></div>
        <div className="hero-slide hero-slide-2"></div>
        <div className="hero-slide hero-slide-3"></div>
        <div className="hero-slide hero-slide-4"></div>
      </div>
      <div className="container hero-inner">
        <div className="hero-copy reveal">
          <div className="eyebrow">ORIGENNT / GLOBAL CONSULTING INDEX</div>
          <h1>
            Know where your business stands
            <span>.</span>
          </h1>
          <p>
            Assess business readiness, examine public evidence, and compare your organisation with relevant industry and
            market benchmarks — from your home market to international peers.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#index">
              Build your company profile →
            </a>
            <a className="ghost-button" href="#methodology">
              How the index works ↘
            </a>
          </div>
        </div>
      </div>
      <div className="hero-meta">
        <div className="container hero-meta-inner">
          <div className="hero-tabs" aria-label="Index dimensions">
            <a className="hero-tab active" href="#index">
              Company profile
            </a>
            <a className="hero-tab" href="#benchmark">
              Industry
            </a>
            <a className="hero-tab" href="#markets">
              Markets
            </a>
            <a className="hero-tab" href="#methodology">
              Methodology
            </a>
          </div>
          <div className="scroll-cue">
            <span>Explore the index</span>
            <span>↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
