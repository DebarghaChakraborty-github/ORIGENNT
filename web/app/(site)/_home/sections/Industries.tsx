import Link from "next/link";

// INDUSTRIES
export default function Industries() {
  return (
    <section className="section" id="industries">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Where we work</div>
            <h2>
              Context changes.
              <br />
              Structure still matters.
            </h2>
            <p className="section-intro">
              {" "}
              Our work is shaped by each sector’s operating realities, customer expectations and growth priorities.
              Explore the environments in which our capabilities can be applied.{" "}
            </p>
          </div>
          <Link href="/contact-us">Discuss your industry →</Link>
        </div>
        <div className="industry-grid">
          <article
            role="img"
            aria-label="Healthcare consulting context"
            className="industry reveal"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>Healthcare</strong>
              <small>Systems · Workforce · Operations</small>
            </div>
          </article>
          <article
            role="img"
            aria-label="Manufacturing consulting context"
            className="industry reveal delay-1"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>Manufacturing</strong>
              <small>Operations · Systems · Scale</small>
            </div>
          </article>
          <article
            role="img"
            aria-label="Retail and consumer consulting context"
            className="industry reveal delay-2"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>{"Retail & Consumer"}</strong>
              <small>Growth · Commercial · Operations</small>
            </div>
          </article>
          <article
            role="img"
            aria-label="Education consulting context"
            className="industry reveal"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>Education</strong>
              <small>Organisation · Workforce · Systems</small>
            </div>
          </article>
          <article
            role="img"
            aria-label="BFSI consulting context"
            className="industry reveal delay-1"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>BFSI</strong>
              <small>Governance · Operations · Technology</small>
            </div>
          </article>
          <article
            role="img"
            aria-label="Technology consulting context"
            className="industry reveal delay-2"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>Technology</strong>
              <small>Digital · Analytics · Automation</small>
            </div>
          </article>
          <article
            role="img"
            aria-label="Infrastructure consulting context"
            className="industry reveal"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>Infrastructure</strong>
              <small>Execution · Systems · Scale</small>
            </div>
          </article>
          <article
            role="img"
            aria-label="Social sector consulting context"
            className="industry reveal delay-1"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=82')",
            }}
          >
            <div>
              <strong>Social Sector</strong>
              <small>Structure · People · Impact</small>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
