// APPLICATION PROCESS
export default function ApplicationProcess() {
  return (
    <section className="career-process-section" id="application-process" aria-labelledby="career-process-title">
      <div className="container career-process-layout">
        <div className="career-process-intro">
          <span className="career-overline">WHAT HAPPENS NEXT</span>
          <h2 id="career-process-title">
            Clear steps.
            <br />
            <em>No false promises.</em>
          </h2>
          <p>
            We review applications against current needs and the specific pathway. We do not treat every applicant as a
            fit for every opportunity.
          </p>
        </div>
        <ol className="career-process-list">
          <li>
            <span>01</span>
            <div>
              <h3>Submit your profile</h3>
              <p>
                Share accurate contact details, relevant experience, a portfolio or profile link, and the kind of work
                you are seeking.
              </p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Initial review</h3>
              <p>
                The team assesses relevance, evidence of capability, availability and alignment with an active
                requirement or programme.
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Conversation or assessment</h3>
              <p>
                Where appropriate, we may request a discussion, work samples or additional information. Do not send
                confidential client or employer material.
              </p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <h3>Written terms before onboarding</h3>
              <p>
                Any role, project, commission, stipend, incentive, duration, deliverables and payment terms must be
                confirmed in writing before you commit.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
