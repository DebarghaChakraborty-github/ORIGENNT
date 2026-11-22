import Link from "next/link";
import Counter from "../Counter";

// MEMBERSHIP & PAYMENTS
export default function Payments() {
  return (
    <>
      <section className="fc-section fc-section-dark" id="payments">
        <div className="container">
          <div className="fc-section-head">
            <div>
              <div className="fc-kicker">Two clear payment pathways</div>
              <h2>
                Choose what you’re
                <br />
                paying for.
              </h2>
            </div>
            <p className="fc-intro">
              Select the correct pathway before proceeding. Annual membership and an individual corporate roundtable are
              separate purchases, each with its own amount and reference.
            </p>
          </div>
          <div className="fc-pricing-grid">
            <article className="fc-price-card featured">
              <div className="fc-price-type">01 · Annual membership</div>
              <h3>ORIGENNT Founders’ Circle</h3>
              <div className="fc-price-amount" data-fc-price-prepared="true" aria-label="₹49,999 per year">
                ₹<Counter target={49999} duration={1550} className="fc-price-counter" />
                <small>/ year</small>
              </div>
              <p className="fc-price-note">
                Annual membership application for the Founders’ Circle. Membership is subject to application review and
                applicable terms.
              </p>
              <a
                className="fc-application-link"
                href="https://docs.google.com/forms/d/e/1FAIpQLSc4t0NGc02AvCDth5w0ALwHGkzH6CvTz8Qo7wRMeN4de63uQg/viewform?usp=dialog"
                rel="noopener noreferrer"
                target="_blank"
              >
                Step 1 · Complete the membership application <span aria-hidden="true">↗</span>
              </a>
              <ul className="fc-price-list">
                <li>Access to the curated Founders’ Circle membership process.</li>
                <li>Peer learning and focused business conversations.</li>
                <li>Opportunity to apply for selected roundtable sessions.</li>
                <li>Individual meetup fee remains separate at ₹1,499 per meetup.</li>
              </ul>
              <button className="fc-button fc-button-primary" data-amount="49999" data-payment="annual">
                Pay annual membership · ₹49,999 ↗
              </button>
            </article>
            <article className="fc-price-card">
              <div className="fc-price-type">02 · Individual meetup</div>
              <h3>Next corporate roundtable</h3>
              <div className="fc-price-amount" data-fc-price-prepared="true" aria-label="₹1,499 per meetup">
                ₹<Counter target={1499} duration={1550} className="fc-price-counter" />
                <small>/ meetup</small>
              </div>
              <p className="fc-price-note">
                Payment for an individual Founders’ Circle meetup. Confirm the applicable session and your participation
                eligibility before payment.
              </p>
              <ul className="fc-price-list">
                <li>Individual meetup participation fee.</li>
                <li>Friday roundtable format: 7:30 AM–10:00 AM.</li>
                <li>Venue: ORIGENNT Conference Hall, Bhubaneswar.</li>
                <li>Participation is subject to selection and session availability.</li>
              </ul>
              <Link className="fc-application-link" href="/contact-us">
                Confirm session availability before payment <span aria-hidden="true">↗</span>
              </Link>{" "}
              <button className="fc-button fc-button-primary" data-amount="1499" data-payment="meetup">
                Pay for a meetup · ₹1,499 ↗
              </button>
            </article>
          </div>
          <div className="fc-payment-warning">
            Important: the annual membership fee and individual meetup fee are separate. Payment alone does not
            guarantee membership approval or a seat at a specific session. Do not make a meetup payment until the
            relevant session and participation arrangements have been confirmed. After verified payment, the system
            should issue a unique reference code and record it in the Founders’ Circle spreadsheet.
          </div>
        </div>
      </section>
    </>
  );
}
