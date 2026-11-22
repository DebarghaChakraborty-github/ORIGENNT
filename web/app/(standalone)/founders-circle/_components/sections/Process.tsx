import Counter from "../Counter";

// PROCESS
export default function Process() {
  return (
    <>
      <section className="fc-section fc-section-paper" id="process">
        <div className="container">
          <div className="fc-section-head">
            <div>
              <div className="fc-kicker">Clear, accountable process</div>
              <h2>
                From payment to
                <br />
                reference code.
              </h2>
            </div>
            <p className="fc-intro">
              The payment system must verify transactions on the server, create a unique reference and record the
              result. A browser redirect alone must never be treated as proof of payment.
            </p>
          </div>
          <div className="fc-steps">
            <article className="fc-step">
              <strong data-fc-counter-prepared="true">
                STEP <Counter target={1} pad={2} duration={700} className="fc-index-counter" />
              </strong>
              <h3>Choose a pathway</h3>
              <p>Select annual membership or an individual meetup. Check the amount and terms.</p>
            </article>
            <article className="fc-step">
              <strong data-fc-counter-prepared="true">
                STEP <Counter target={2} pad={2} duration={700} className="fc-index-counter" />
              </strong>
              <h3>Complete payment</h3>
              <p>
                Continue through the configured secure payment gateway. Never share card or banking credentials with
                ORIGENNT.
              </p>
            </article>
            <article className="fc-step">
              <strong data-fc-counter-prepared="true">
                STEP <Counter target={3} pad={2} duration={700} className="fc-index-counter" />
              </strong>
              <h3>Verify transaction</h3>
              <p>The server validates the payment signature and transaction status before recording success.</p>
            </article>
            <article className="fc-step">
              <strong data-fc-counter-prepared="true">
                STEP <Counter target={4} pad={2} duration={700} className="fc-index-counter" />
              </strong>
              <h3>Receive your code</h3>
              <p>
                A unique application/payment reference is generated and recorded in the configured spreadsheet
                integration.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
