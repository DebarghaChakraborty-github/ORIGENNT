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
          <div className="eyebrow">CAREERS AT ORIGENNT / PEOPLE WHO MAKE THINGS MOVE</div>
          <h1>
            Make work <span>matter.</span>
          </h1>
          <p>
            ORIGENNT works at the point where strategy meets execution. We bring structure to businesses, help teams
            work better and turn ambitious plans into practical progress. If you care about the quality of the work—not
            just the title—there may be a place for you here.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#opportunities">
              Find your pathway ↓
            </a>
            <a className="ghost-button" href="#career-application">
              Introduce yourself ↘
            </a>
          </div>
        </div>
      </div>
      <div className="hero-meta">
        <div className="container hero-meta-inner">
          <div aria-label="Focus areas" className="hero-tabs">
            <a className="hero-tab active" href="#our-work">
              Our work
            </a>
            <a className="hero-tab" href="#internships">
              Internships
            </a>
            <a className="hero-tab" href="#referrals">
              Referrals
            </a>
            <a className="hero-tab" href="#freelancers">
              Freelancers
            </a>
            <a className="hero-tab" href="#campus-ambassador">
              Campus
            </a>
            <a className="hero-tab" href="#career-application">
              Apply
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
