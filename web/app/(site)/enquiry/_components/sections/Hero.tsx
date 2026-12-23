// HERO BANNER (slides + progress bar are animated by EnquiryEffects)
export default function Hero() {
  return (
    <div className="contact-hero-banner enquiry-hero">
      <div aria-hidden="true" className="contact-hero-slides">
        <div className="contact-hero-slide is-active"></div>
        <div className="contact-hero-slide"></div>
        <div className="contact-hero-slide"></div>
        <div className="contact-hero-slide"></div>
      </div>
      <div className="container">
        <div className="contact-hero">
          <div>
            <div className="contact-eyebrow">A conversation with ORIGENNT</div>
            <h1 id="enquiry-title">
              Send an
              <br />
              <em>enquiry.</em>
            </h1>
            <p className="contact-lead">
              Tell us what you are trying to change, build or improve. We’ll review the context and direct your enquiry
              toward a relevant consulting or implementation conversation.
            </p>
          </div>
          <p className="contact-aside">
            For businesses, startups, institutions and growing teams. We welcome enquiries from India, the UAE, the
            wider GCC and other markets.
          </p>
        </div>
      </div>
      <div className="contact-hero-bottom">
        <a href="#engagements">Engagement areas</a>
        <a href="#enquiry-form">Your requirement</a>
        <a href="#next-steps">What happens next</a>
      </div>
      <div className="contact-hero-slideshow-label">Strategy · Capability · Implementation</div>
      <div className="contact-hero-progress">
        <span className="run"></span>
      </div>
    </div>
  );
}
