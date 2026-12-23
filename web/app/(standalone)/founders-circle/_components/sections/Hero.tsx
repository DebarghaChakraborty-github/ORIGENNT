import Counter from "../Counter";

// HERO
export default function Hero() {
  return (
    <>
      <section aria-label="ORIGENNT Founders’ Circle" className="fc-hero" id="top">
        <div aria-hidden="true" className="fc-slides">
          <div className="fc-slide active"></div>
          <div className="fc-slide"></div>
          <div className="fc-slide"></div>
          <div className="fc-slide"></div>
        </div>
        <div className="container fc-hero-inner">
          <div className="fc-hero-copy">
            <div className="fc-eyebrow">ORIGENNT · FOUNDERS’ CIRCLE</div>
            <h1>
              Better business
              <br />
              starts in the <span>right room.</span>
            </h1>
            <p className="fc-hero-copy">
              A curated community for founders and business leaders who value focused conversations, shared experience
              and meaningful professional relationships.
            </p>
            <div className="fc-hero-actions">
              <a className="fc-button fc-button-primary" href="#payments">
                Explore payment options <span>↗</span>
              </a>{" "}
              <a className="fc-button fc-button-glass" href="#benefits">
                Explore the Circle
              </a>
            </div>
          </div>
        </div>
        <div className="fc-hero-bottom">
          <div className="container fc-hero-bottom-inner">
            <div className="fc-hero-stats">
              <div className="fc-stat">
                <small>Community</small>
                <strong>{"Founders & Business Leaders"}</strong>
              </div>
              <div className="fc-stat">
                <small>Roundtable</small>
                <strong>Friday · 7:30–10:00 AM</strong>
              </div>
              <div className="fc-stat">
                <small>Location</small>
                <strong>Bhubaneswar, Odisha</strong>
              </div>
              <div className="fc-stat">
                <small>Session capacity</small>
                <strong data-fc-capacity-prepared="true">
                  <Counter target={10} duration={1100} className="fc-capacity-counter" /> selected participants
                </strong>
              </div>
            </div>
            <div aria-label="Hero slideshow controls" className="fc-slide-dots">
              <button aria-label="Show slide 1" className="fc-dot active" data-slide="0"></button>
              <button aria-label="Show slide 2" className="fc-dot" data-slide="1"></button>
              <button aria-label="Show slide 3" className="fc-dot" data-slide="2"></button>
              <button aria-label="Show slide 4" className="fc-dot" data-slide="3"></button>
            </div>
          </div>
        </div>
        {/* appended by the old motion script */}
        <div className="fc-hero-orb" aria-hidden="true"></div>
      </section>
    </>
  );
}
