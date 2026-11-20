// ABOUT / REALITY
export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">The reality</div>
            <h2>
              Businesses have the tools.
              <br />
              Structure is the difference.
            </h2>
            <p className="section-intro">
              {" "}
              Skilled people, external partners, software and technology can all exist inside an organisation, yet
              outcomes can remain inconsistent when the systems connecting them are not structured. ORIGENNT's central
              proposition is structured business enablement.{" "}
            </p>
          </div>
          <a
            className="ghost-button"
            style={{ color: "#111", borderColor: "var(--line)", background: "#fff" }}
            href="#services"
          >
            What We Solve →
          </a>
        </div>
        <div className="profile-grid">
          <article className="neo reveal delay-1" style={{ padding: "0", overflow: "hidden" }}>
            <div
              style={{
                height: "150px",
                background:
                  "linear-gradient(135deg,rgba(0,0,0,.25),rgba(0,0,0,.7)),url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=82') center/cover",
              }}
            ></div>
            <div style={{ padding: "18px" }}>
              <strong style={{ fontSize: "13px" }}>Tools</strong>
              <p style={{ marginTop: "6px" }}>Software, platforms and technology investments are in place.</p>
            </div>
          </article>
          <article className="neo reveal delay-1" style={{ padding: "0", overflow: "hidden" }}>
            <div
              style={{
                height: "150px",
                background:
                  "linear-gradient(135deg,rgba(0,0,0,.25),rgba(0,0,0,.7)),url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=82') center/cover",
              }}
            ></div>
            <div style={{ padding: "18px" }}>
              <strong style={{ fontSize: "13px" }}>Vendors</strong>
              <p style={{ marginTop: "6px" }}>External partners and service providers can be engaged.</p>
            </div>
          </article>
          <article className="neo reveal delay-2" style={{ padding: "0", overflow: "hidden" }}>
            <div
              style={{
                height: "150px",
                background:
                  "linear-gradient(135deg,rgba(0,0,0,.25),rgba(0,0,0,.7)),url('https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=82') center/cover",
              }}
            ></div>
            <div style={{ padding: "18px" }}>
              <strong style={{ fontSize: "13px" }}>Talent</strong>
              <p style={{ marginTop: "6px" }}>Skilled people can be hired while results remain unpredictable.</p>
            </div>
          </article>
          <article className="neo reveal delay-2" style={{ padding: "0", overflow: "hidden" }}>
            <div
              style={{
                height: "150px",
                background:
                  "linear-gradient(135deg,rgba(0,0,0,.25),rgba(0,0,0,.7)),url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=82') center/cover",
              }}
            ></div>
            <div style={{ padding: "18px" }}>
              <strong style={{ fontSize: "13px" }}>Disconnected systems</strong>
              <p style={{ marginTop: "6px" }}>Processes, people and platforms can operate without one control layer.</p>
            </div>
          </article>
          <article
            className="neo reveal delay-3"
            style={{ gridColumn: "span 2", padding: "28px", background: "linear-gradient(145deg,#fff,#f0f0ee)" }}
          >
            <div className="section-kicker">Key insight</div>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "30px", fontWeight: "500", margin: "8px 0 12px" }}>
              {" "}
              “Businesses don't fail due to effort. They fail due to lack of structured enablement.”{" "}
            </h3>
            <p style={{ margin: "0", color: "var(--muted)", fontSize: "11px", lineHeight: "1.55" }}>
              {" "}
              Sustainable progress takes more than effort. It takes clear priorities, capable teams and systems that
              turn decisions into consistent execution.{" "}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
