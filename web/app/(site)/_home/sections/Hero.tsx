// HERO
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-slideshow" aria-hidden="true">
        <div className="hero-slide hero-slide-1 active"></div>
        <div className="hero-slide hero-slide-2"></div>
        <div className="hero-slide hero-slide-3"></div>
        <div className="hero-slide hero-slide-4"></div>
      </div>
      <div className="container hero-inner">
        <div className="hero-copy reveal">
          <div className="eyebrow">{"Management Consulting & Strategy Firm"}</div>
          <h1>
            We design how businesses <span>operate.</span>
          </h1>
          <p>
            {" "}
            ORIGENNT specializes in structured business enablement — designing Business Structure, Workforce Systems and
            Execution Models that bring strategy, people, processes and technology into a more coherent operating
            system.{" "}
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#services">
              Explore What We Do →
            </a>{" "}
            <a className="ghost-button" href="#approach">
              See Our Approach ↘
            </a>
          </div>
        </div>
      </div>
      <div className="hero-meta">
        <div className="container hero-meta-inner">
          <div className="hero-tabs" aria-label="Focus areas">
            <a className="hero-tab active" href="#services">
              Structure
            </a>{" "}
            <a className="hero-tab" href="#pillars">
              Workforce
            </a>{" "}
            <a className="hero-tab" href="#services">
              Operations
            </a>{" "}
            <a className="hero-tab" href="#ecosystem">
              Technology
            </a>{" "}
            <a className="hero-tab" href="#approach">
              Execution
            </a>
          </div>
          <div className="scroll-cue">
            <span>Scroll to explore</span> <span>↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
