// CONTACT DETAILS, MAP, SOCIAL LINKS
export default function ContactDetails() {
  return (
    <>
      <aside className="contact-details" aria-label="Contact information">
        <section className="contact-panel">
          <h3>Corporate enquiries</h3>
          <h2>Start with the right conversation.</h2>
          <p>For general, corporate, institutional and business enquiries, contact our team directly.</p>
          <div className="contact-line">
            <strong>General</strong>
            <span className="email-obfuscated">origennt [at] gmail [dot] com</span>
          </div>
          <div className="contact-line">
            <strong>Business</strong>
            <span className="email-obfuscated">admin [at] origennt [dot] com</span>
          </div>
        </section>
        <section className="contact-panel location-panel" id="contact-details">
          <h3>Find ORIGENNT</h3>
          <h2>Odisha, India.</h2>
          <p className="location-intro">
            Our registered address and operating base in Odisha. Please arrange meetings in advance.
          </p>
          <div className="contact-line">
            <strong>Registered</strong>
            <span>
              NO-A2/304 MJ Woods, Jagannath Prasad, Andharua, Barang, Cuttack, Odisha 754005
              <br />
              <a
                href="https://www.google.com/maps/search/?api=1&query=NO-A2%2F304+MJ+Woods%2C+Jagannath+Prasad%2C+Andharua%2C+Barang%2C+Cuttack%2C+Odisha+754005"
                target="_blank"
                rel="noopener"
              >
                Open registered address ↗
              </a>
            </span>
          </div>
          <div className="contact-line">
            <strong>Operations</strong>
            <span>
              DLF Cyber City, Patia, Bhubaneswar, Odisha
              <br />
              <a
                href="https://www.google.com/maps/search/?api=1&query=DLF+Cyber+City%2C+Patia%2C+Bhubaneswar%2C+Odisha"
                target="_blank"
                rel="noopener"
              >
                Open operations office ↗
              </a>
            </span>
          </div>
          <div className="contact-map-shell">
            <div className="map-topline">
              <span>ORIGENNT · ODISHA</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=DLF+Cyber+City%2C+Patia%2C+Bhubaneswar%2C+Odisha"
                target="_blank"
                rel="noopener"
              >
                Open in Google Maps ↗
              </a>
            </div>
            <iframe
              title="Google Map showing DLF Cyber City, Patia, Bhubaneswar"
              src="https://maps.google.com/maps?q=DLF%20Cyber%20City%2C%20Patia%2C%20Bhubaneswar%2C%20Odisha&output=embed"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
            <div className="map-caption">
              <span className="map-pin" aria-hidden="true"></span>
              <span>
                <strong>Operations office</strong>
                <small>DLF Cyber City · Patia · Bhubaneswar</small>
              </span>
            </div>
          </div>
        </section>
        <section className="contact-panel social-connect-panel" aria-labelledby="social-connect-title">
          <h3>Connect with ORIGENNT</h3>
          <h2 id="social-connect-title">
            Follow the work.
            <br />
            <em>Join the conversation.</em>
          </h2>
          <p>Updates on business strategy, people, operations, opportunities and partnerships.</p>
          <div className="contact-social-grid">
            <a
              className="contact-social-link"
              href="https://www.linkedin.com/company/origennt/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-mark brand-logo brand-linkedin">
                <img src="https://cdn.simpleicons.org/linkedin/0A66C2" alt="" loading="lazy" />
              </span>
              <span>
                <strong>LinkedIn</strong>
                <small>{"Company updates & insights"}</small>
              </span>
              <span className="contact-social-arrow">↗</span>
            </a>{" "}
            <a
              className="contact-social-link"
              href="https://www.instagram.com/origennt/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-mark brand-logo brand-instagram">
                <img src="https://cdn.simpleicons.org/instagram/E4405F" alt="" loading="lazy" />
              </span>
              <span>
                <strong>Instagram</strong>
                <small>{"Ideas, stories & updates"}</small>
              </span>
              <span className="contact-social-arrow">↗</span>
            </a>{" "}
            <a className="contact-social-link" href="https://x.com/origennt" target="_blank" rel="noopener noreferrer">
              <span className="contact-social-mark brand-logo brand-x">
                <img src="https://cdn.simpleicons.org/x/000000" alt="" loading="lazy" />
              </span>
              <span>
                <strong>X</strong>
                <small>{"News, perspectives & updates"}</small>
              </span>
              <span className="contact-social-arrow">↗</span>
            </a>{" "}
            <a
              className="contact-social-link"
              href="https://wa.me/919861168291"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-mark brand-logo brand-whatsapp">
                <img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="" loading="lazy" />
              </span>
              <span>
                <strong>WhatsApp</strong>
                <small>Chat with our team · +91 98611 68291</small>
              </span>
              <span className="contact-social-arrow">↗</span>
            </a>{" "}
            <a
              className="contact-social-link"
              href="https://www.google.com/search?q=ORIGENNT+reviews"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-mark brand-logo brand-google">
                <img src="https://cdn.simpleicons.org/google/4285F4" alt="" loading="lazy" />
              </span>
              <span>
                <strong>{"Google Business & Reviews"}</strong>
                <small>Find our business profile and review us</small>
              </span>
              <span className="contact-social-arrow">↗</span>
            </a>{" "}
            <a
              className="contact-social-link"
              href="https://clutch.co/profile/origennt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-mark brand-logo brand-clutch">
                <img src="https://cdn.simpleicons.org/clutch/17313B" alt="" loading="lazy" />
              </span>
              <span>
                <strong>Clutch</strong>
                <small>Explore our company profile</small>
              </span>
              <span className="contact-social-arrow">↗</span>
            </a>{" "}
            <a
              className="contact-social-link"
              href="https://calendar.app.google/oQE9SdfBL4Ky6L5D7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-social-mark brand-logo brand-calendar">
                <img src="https://cdn.simpleicons.org/googlecalendar/4285F4" alt="" loading="lazy" />
              </span>
              <span>
                <strong>Book a Meeting</strong>
                <small>Schedule a conversation with ORIGENNT</small>
              </span>
              <span className="contact-social-arrow">↗</span>
            </a>
          </div>
        </section>
      </aside>
    </>
  );
}
