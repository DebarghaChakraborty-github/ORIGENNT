// HERO SLIDESHOW (slides rotated by ContactEffects)
export default function ContactHero() {
  return (
    <>
      <div className="contact-hero-banner" aria-label="ORIGENNT contact hero slideshow">
        <div className="contact-hero-slides" aria-hidden="true">
          <div className="contact-hero-slide is-active"></div>
          <div className="contact-hero-slide"></div>
          <div className="contact-hero-slide"></div>
          <div className="contact-hero-slide"></div>
        </div>
        <div className="container">
          <div className="contact-hero">
            <div>
              <div className="contact-eyebrow">Contact ORIGENNT</div>
              <h1 id="contact-title">
                Let’s discuss
                <br />
                what comes <em>next.</em>
              </h1>
              <p className="contact-lead">
                Based in India and open to cross-border conversations. Tell us what your organisation is working toward
                in India, the UAE or another market, and we’ll direct your enquiry to the right team.
              </p>
            </div>
            <p className="contact-aside">
              For UAE, GCC and international enquiries, share your market, objectives and operating context. Online
              conversations can be booked directly below.
            </p>
          </div>
        </div>
        <div className="contact-hero-bottom" aria-label="Contact areas">
          <a href="#contact-form">Enquiries</a>
          <a href="#contact-details">Corporate</a>
          <a href="#contact-form">Services</a>
          <a href="#contact-form">Partnerships</a>
        </div>
        <div className="contact-hero-slideshow-label">Business · Cities · Possibility</div>
        <div className="contact-hero-progress" aria-hidden="true">
          <span className="run"></span>
        </div>
      </div>
    </>
  );
}
