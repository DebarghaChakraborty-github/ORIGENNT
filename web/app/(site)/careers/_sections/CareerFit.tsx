// CHOOSE — who each route suits
export default function CareerFit() {
  return (
    <section className="career-fit" id="choose">
      <div className="career-wrap career-fit-grid">
        <div className="career-fit-lead reveal">
          <div className="career-overline">03 / A CLEAR-EYED CHOICE</div>
          <h2>
            Which path is
            <br />
            <em>right for you?</em>
          </h2>
          <p>
            There is no universal best option. Choose based on the work you want, the time you can commit and the level
            of certainty you need.
          </p>
        </div>
        <div className="career-fit-table reveal">
          <div className="career-fit-row career-fit-head">
            <span>YOUR PRIORITY</span>
            <span>START HERE</span>
            <span>BE REALISTIC ABOUT</span>
          </div>
          <div className="career-fit-row">
            <span>Learn through supervised practical work</span>
            <b>Paid internship</b>
            <span>Eligibility and terms vary by listing; selection is not guaranteed.</span>
          </div>
          <div className="career-fit-row">
            <span>Connect businesses to useful services</span>
            <b>Referral / affiliate</b>
            <span>Commission depends on documented rules and qualifying outcomes.</span>
          </div>
          <div className="career-fit-row">
            <span>Deliver specialist work independently</span>
            <b>Freelancer</b>
            <span>Project availability, scope and payment terms vary.</span>
          </div>
          <div className="career-fit-row">
            <span>Build a sustained role in a team</span>
            <b>Employment</b>
            <span>Apply against current requirements; no role or offer is implied.</span>
          </div>
          <div className="career-fit-row">
            <span>Create opportunities for a learner community</span>
            <b>Institutional partner</b>
            <span>Needs shared goals, coordination and agreed delivery.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
