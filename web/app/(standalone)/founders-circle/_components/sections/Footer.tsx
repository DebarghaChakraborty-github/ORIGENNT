import Link from "next/link";
// FOOTER
export default function Footer() {
  return (
    <>
      <footer className="fc-footer">
        <div className="container">
          <div className="fc-footer-top">
            <a aria-label="ORIGENNT home" href="/">
              <img
                alt="ORIGENNT — Where Talent Meets Strategy"
                className="fc-footer-logo"
                src="/images/founders-circle/logo-negative.png"
              />
            </a>
            <nav aria-label="Footer navigation" className="fc-footer-links">
              <a href="#circle">The Circle</a>
              <a href="#benefits">Benefits</a>
              <a href="#market-context">Market context</a>
              <a href="#who-its-for">Who it’s for</a>
              <a href="#roundtable-format">Session format</a>
              <a href="#fc-experience">The Experience</a>
              <a href="#payments">Payment options</a>
              <a href="#process">How it works</a>
              <a href="#faq">FAQs</a>
              <a href="#sme-contact">SME support</a>
              <Link href="/about">About ORIGENNT</Link>
              <Link href="/contact-us">Contact ORIGENNT</Link>
              <a href="/">Main website</a>
            </nav>
          </div>
          <div className="fc-footer-bottom">
            <span>
              © <span id="fcYear"></span> ORIGENNT PRIVATE LIMITED. All rights reserved.
            </span>
            <span>Founders’ Circle · Bhubaneswar, India</span>
          </div>
        </div>
      </footer>
    </>
  );
}
