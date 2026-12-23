import Link from "next/link";

// CAREERS
export default function CareersFeature() {
  return (
    <section className="section orx-careers-feature" id="careers">
      <div className="container">
        <div className="orx-careers-shell reveal">
          <div className="orx-careers-copy">
            <div className="section-kicker">{"Careers & collaboration"}</div>
            <p className="orx-careers-overline">Build what moves business forward.</p>
            <h2>
              Bring your perspective.
              <br />
              <span>Build what comes next.</span>
            </h2>
            <p className="orx-careers-intro">
              Work with ORIGENNT across business strategy, operations, people and implementation. Choose a pathway that
              fits your experience, strengths and the way you want to contribute.
            </p>
            <div className="orx-careers-paths" aria-label="Available contribution pathways">
              <span>Paid internships</span>
              <span>Campus ambassadors</span>
              <span>Affiliate referrals</span>
              <span>Freelance projects</span>
              <span>Career applications</span>
            </div>
            <Link className="primary-button orx-careers-cta" href="/careers">
              {"Explore careers & pathways"} <span aria-hidden="true">↗</span>
            </Link>
            <p className="orx-careers-note">
              Each pathway has its own expectations and terms. Review the details before applying.
            </p>
          </div>
          <div
            className="orx-careers-visual"
            role="img"
            aria-label="Contemporary business district and professional workspace"
          >
            <div className="orx-careers-image orx-careers-image-main"></div>
            <div className="orx-careers-image orx-careers-image-inset"></div>
            <div className="orx-careers-image-caption">
              <span>ORIGENNT</span>
              <span>People. Practice. Progress.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
