import GciProfileForm from "../_components/GciProfileForm";
// INDEX — company profile form
export default function IndexIntro() {
  return (
    <section className="section gci-intro" id="index">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">The Global Consulting Index</div>
            <h2>
              One company. A wider
              <br />
              <span style={{ color: "var(--red)" }}>competitive context.</span>
            </h2>
            <p className="section-intro">
              Start with the company and the market you want to understand. ORIGENNT’s index combines a structured
              readiness assessment with public-source research and comparable industry evidence. It does not invent
              private company data or unsupported rankings.
            </p>
          </div>
          <div className="gci-intro-note">
            ASSESSMENT <b>+</b> PUBLIC EVIDENCE <b>+</b> INDUSTRY CONTEXT
          </div>
        </div>
        <div className="gci-workspace">
          <GciProfileForm
            before={
              <>
                <div className="gci-panel-top">
                  <span className="section-kicker">01 / Define the company</span>
                  <span className="gci-status">
                    <i></i> Research profile
                  </span>
                </div>
                <h3>Build a comparison profile</h3>
                <p className="gci-small">
                  Enter what you know. Use a company website or public profile to improve the evidence match.
                </p>
                <div className="gci-fields">
                  <label>
                    Company name <input id="gciCompany" required placeholder="e.g. Example Technologies Ltd." />
                  </label>{" "}
                  <label>
                    Company website <input id="gciWebsite" type="url" placeholder="https://company.com" />
                  </label>{" "}
                  <label>
                    Industry / sector{" "}
                    <select id="gciIndustry" required>
                      <option value="">Select an industry</option>
                      <option>{"Technology & IT Services"}</option>
                      <option>Manufacturing</option>
                      <option>{"Healthcare & Life Sciences"}</option>
                      <option>Professional Services</option>
                      <option>{"Retail & Consumer"}</option>
                      <option>Financial Services</option>
                      <option>{"Construction & Infrastructure"}</option>
                      <option>{"Education & Training"}</option>
                      <option>{"Logistics & Supply Chain"}</option>
                      <option>{"Hospitality & Tourism"}</option>
                      <option>{"Energy & Utilities"}</option>
                      <option>Other / diversified</option>
                    </select>
                  </label>{" "}
                  <label>
                    Home market{" "}
                    <select id="gciCountry" required>
                      <option value="India">India</option>
                      <option value="United Arab Emirates">United Arab Emirates</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Australia">Australia</option>
                      <option value="Germany">Germany</option>
                      <option value="Other">Other / specify in notes</option>
                    </select>
                  </label>{" "}
                  <label>
                    Company size{" "}
                    <select id="gciSize">
                      <option value="Micro / 1–9">Micro · 1–9 employees</option>
                      <option value="Small / 10–49">Small · 10–49 employees</option>
                      <option value="Medium / 50–249">Medium · 50–249 employees</option>
                      <option value="Large / 250+">Large · 250+ employees</option>
                      <option value="Unknown">Not sure</option>
                    </select>
                  </label>{" "}
                  <label>
                    Comparison scope{" "}
                    <select id="gciScope">
                      <option value="National">National peers</option>
                      <option value="Regional">Regional / GCC peers</option>
                      <option value="International">International peers</option>
                      <option value="All">National + international</option>
                    </select>
                  </label>
                </div>
                <div className="gci-check-row">
                  <label className="gci-check">
                    <input id="gciUsePublic" type="checkbox" defaultChecked /> Search public company information and
                    filings
                  </label>
                  <label className="gci-check">
                    <input id="gciUseBenchmarks" type="checkbox" defaultChecked /> Include official country and industry
                    benchmarks
                  </label>
                </div>
              </>
            }
            after={
              <>
                <label className="gci-full-label">
                  What should the analysis focus on?{" "}
                  <textarea
                    id="gciObjective"
                    rows={3}
                    placeholder="e.g. growth readiness, operating efficiency, workforce capability, expansion into the UAE…"
                  />
                </label>{" "}
                <button className="primary-button gci-submit" type="submit">
                  Build intelligence brief <span>↗</span>
                </button>
                <p className="gci-disclaimer">
                  A preliminary assessment is not a certified credit, investment or company ranking. Company-specific
                  findings require verifiable evidence.
                </p>
              </>
            }
          />
          <aside className="gci-side-stack">
            <article className="gci-side-card gci-dark">
              <div className="section-kicker">02 / Compare with context</div>
              <h3>
                Relevant peers.
                <br />
                Comparable evidence.
              </h3>
              <p>
                Choose the right market and company size before comparing results. A startup should not be benchmarked
                against a multinational using the same raw thresholds.
              </p>
              <div className="gci-chip-row">
                <span>Industry</span>
                <span>Country</span>
                <span>Company size</span>
                <span>Evidence quality</span>
              </div>
            </article>
            <article className="gci-side-card">
              <div className="section-kicker">03 / What the index examines</div>
              <div className="gci-dimension-list">
                <div>
                  <b>01</b>
                  <span>
                    <strong>Strategic clarity</strong>
                    <small>Direction, priorities, market positioning</small>
                  </span>
                </div>
                <div>
                  <b>02</b>
                  <span>
                    <strong>Organisation</strong>
                    <small>Roles, governance, accountability</small>
                  </span>
                </div>
                <div>
                  <b>03</b>
                  <span>
                    <strong>Operational structure</strong>
                    <small>Processes, controls, service delivery</small>
                  </span>
                </div>
                <div>
                  <b>04</b>
                  <span>
                    <strong>Workforce system</strong>
                    <small>Capacity, skills, performance systems</small>
                  </span>
                </div>
                <div>
                  <b>05</b>
                  <span>
                    <strong>Technology enablement</strong>
                    <small>Digital systems, data, automation</small>
                  </span>
                </div>
                <div>
                  <b>06</b>
                  <span>
                    <strong>Execution discipline</strong>
                    <small>Measurement, review, follow-through</small>
                  </span>
                </div>
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}
