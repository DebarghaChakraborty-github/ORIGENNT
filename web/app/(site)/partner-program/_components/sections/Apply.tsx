import { web3formsKey } from "@/lib/web3forms";
import PartnerApplicationForm from "../PartnerApplicationForm";
import PartnerSlideshow from "../PartnerSlideshow";

// APPLY — slideshow and application form are client components
export default function Apply() {
  return (
    <section className="section" id="apply">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-kicker">Start a conversation</div>
            <h2>Apply for partnership.</h2>
          </div>
          <p className="section-intro">
            Tell us about your organisation, what you bring to the table and what a successful collaboration could look
            like for both sides.
          </p>
        </div>
        <div className="form-layout">
          <aside className="form-aside">
            <div className="section-kicker">Before you apply</div>
            <h3
              style={{
                fontFamily: "var(--serif)",
                fontSize: "34px",
                fontWeight: "500",
                lineHeight: "1.1",
                margin: "0 0 16px",
              }}
            >
              Good partnerships begin with clarity.
            </h3>
            <p style={{ fontSize: "14px", lineHeight: "1.75", color: "var(--muted)" }}>
              We assess organisational fit, complementary capabilities and the potential for sustainable mutual value.
              Share business contact details only; confidential client information is not required at this stage.
            </p>
            <PartnerSlideshow />
            <div className="neo" style={{ padding: "22px", marginTop: "24px" }}>
              <strong style={{ fontSize: "13px" }}>What happens next?</strong>
              <p style={{ fontSize: "12px", lineHeight: "1.7", color: "var(--muted)", marginBottom: "0" }}>
                Our team reviews the application. If there is a potential fit, we may contact your authorised
                representative to discuss next steps.
              </p>
            </div>
          </aside>
          <div className="form-card">
            <PartnerApplicationForm accessKey={web3formsKey()} />
          </div>
        </div>
      </div>
    </section>
  );
}
