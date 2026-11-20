// INSIGHTS
export default function Insights() {
  return (
    <section className="section paper" id="insights">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Insights for action</div>
            <h2>
              Ideas, frameworks
              <br />
              and perspectives.
            </h2>
            <p className="section-intro">
              {" "}
              The editorial layer should eventually connect to ORIGENNT's verified articles, research and frameworks
              rather than fabricated thought-leadership statistics.{" "}
            </p>
          </div>
          <a href="#contact" style={{ color: "var(--red)" }}>
            Explore Insights →
          </a>
        </div>
        <div className="insights">
          <article
            className="insight reveal"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1300&q=84')",
            }}
          >
            <div className="section-kicker">Business transformation</div>
            <h3>From intention to implementation.</h3>
            <p>What it takes to turn strategy into an operating reality.</p>
            <a href="#contact" style={{ fontSize: "10px", color: "white" }}>
              Read more →
            </a>
          </article>
          <article
            className="insight reveal delay-1"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1100&q=84')",
            }}
          >
            <div className="section-kicker">Organisation</div>
            <h3>Building systems for what's next.</h3>
            <p>Structure, workforce and leadership in a changing operating environment.</p>
            <a href="#contact" style={{ fontSize: "10px", color: "white" }}>
              Read more →
            </a>
          </article>
          <article
            className="insight reveal delay-2"
            style={{
              "--image":
                "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=84')",
            }}
          >
            <div className="section-kicker">Technology</div>
            <h3>Technology with operating context.</h3>
            <p>Moving from tools and platforms toward systematic business use.</p>
            <a href="#contact" style={{ fontSize: "10px", color: "white" }}>
              Read more →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
