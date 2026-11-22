import Link from "next/link";
// SME CONTACT
export default function SmeContact() {
  return (
    <>
      <section className="fc-section" id="sme-contact">
        <div className="container">
          <div className="fc-sme">
            <div>
              <div className="fc-kicker">For SMEs and organisations</div>
              <h2>Need support beyond the Circle?</h2>
              <p>
                Founders’ Circle is the community programme. If your SME or organisation needs consulting, workforce,
                operations, implementation or business support, contact ORIGENNT directly to discuss your requirements.
              </p>
              <div aria-label="Direct ORIGENNT contact options" className="fc-contact-links">
                <a href="mailto:origennt@gmail.com?subject=Founders%27%20Circle%20enquiry">Email ORIGENNT</a>
                <a href="tel:+919861168291">Call +91 98611 68291</a>
                <a
                  href="https://wa.me/919861168291?text=Hello%20ORIGENNT%2C%20I%20have%20a%20Founders%27%20Circle%20enquiry."
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  WhatsApp ORIGENNT
                </a>
                <Link href="/our-approach">Our approach</Link>
              </div>
            </div>
            <Link className="fc-button fc-button-primary" href="/contact-us">
              Contact ORIGENNT ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
