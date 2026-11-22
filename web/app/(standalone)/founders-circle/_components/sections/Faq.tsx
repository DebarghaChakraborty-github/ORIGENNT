import Link from "next/link";
// FAQ
export default function Faq() {
  return (
    <>
      <section className="fc-section" id="faq">
        <div className="container">
          <div className="fc-faq-grid">
            <div>
              <div className="fc-kicker">Before you apply or pay</div>
              <h2>
                Good questions.
                <br />
                Clear answers.
              </h2>
              <p className="fc-intro" style={{ marginTop: "20px" }}>
                Review the key distinctions before choosing a payment option. If something is unclear, contact ORIGENNT
                before proceeding.
              </p>
              <Link className="fc-button fc-button-primary" href="/contact-us" style={{ marginTop: "14px" }}>
                Ask ORIGENNT ↗
              </Link>
            </div>
            <div className="fc-faq-list">
              <details>
                <summary>Is the annual membership fee the same as the meetup fee?</summary>
                <div className="fc-faq-answer">
                  No. Annual membership is ₹49,999 per year. An individual meetup is ₹1,499. These are separate payments
                  and one does not automatically include the other.
                </div>
              </details>
              <details>
                <summary>Does payment guarantee membership or a seat?</summary>
                <div className="fc-faq-answer">
                  No. Membership applications are subject to review. Each roundtable has a maximum of 10 selected
                  participants, and membership does not guarantee attendance at every session. Confirm the applicable
                  session before paying an individual meetup fee.
                </div>
              </details>
              <details>
                <summary>When and where are the roundtables held?</summary>
                <div className="fc-faq-answer">
                  The planned format is Friday, 7:30–10:00 AM IST, at ORIGENNT Conference Hall, Bhubaneswar. Confirm the
                  specific session date and venue arrangements with ORIGENNT before making a meetup payment.
                </div>
              </details>
              <details>
                <summary>What happens after a successful payment?</summary>
                <div className="fc-faq-answer">
                  After the payment is verified by the server and successfully recorded by the configured payment-record
                  system, a unique reference code should be shown. Keep that code for follow-up. A browser redirect or
                  payment screenshot alone is not proof of verification.
                </div>
              </details>
              <details>
                <summary>What if money is debited but no reference code appears?</summary>
                <div className="fc-faq-answer">
                  Do not immediately pay again. Keep your Razorpay payment ID or transaction reference and contact
                  ORIGENNT so the transaction can be checked and reconciled.
                </div>
              </details>
              <details>
                <summary>How can an SME contact ORIGENNT for other services?</summary>
                <div className="fc-faq-answer">
                  Use the main ORIGENNT contact page for consulting, workforce, operations, implementation and other
                  business requirements. Founders’ Circle membership and service engagements are separate.
                </div>
              </details>
            </div>
          </div>
          <div className="fc-terms-strip">
            <p>
              <strong>Payment and participation notice.</strong> Confirm current programme terms, session availability,
              cancellation/refund conditions and any applicable taxes with ORIGENNT before payment. Do not assume a
              refund policy or guaranteed attendance where no written term has been provided.
            </p>
            <Link href="/contact-us">Contact for terms ↗</Link>
          </div>
        </div>
      </section>
    </>
  );
}
