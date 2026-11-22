// ENGAGEMENT TERMS
export default function EngagementTerms() {
  return (
    <section className="career-terms-section" id="engagement-terms" aria-labelledby="career-terms-title">
      <div className="container">
        <div className="career-section-heading">
          <span className="career-overline">UNDERSTAND THE ENGAGEMENT</span>
          <h2 id="career-terms-title">
            Different pathways.
            <br />
            <em>Different terms.</em>
          </h2>
          <p>
            Compensation depends on the actual programme, role or project. The following distinctions are intentional;
            no amount or outcome is implied unless it is explicitly confirmed in writing.
          </p>
        </div>
        <div className="career-terms-table-wrap">
          <table className="career-terms-table">
            <thead>
              <tr>
                <th scope="col">Pathway</th>
                <th scope="col">Typical arrangement</th>
                <th scope="col">What to confirm before accepting</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Paid internship</th>
                <td>Structured learning or project exposure through Launchpad.</td>
                <td>
                  Programme fee, eligibility, learning scope, duration, deliverables, any stipend and completion
                  criteria. Apply through the dedicated Launchpad route.
                </td>
              </tr>
              <tr>
                <th scope="row">Freelancer / specialist</th>
                <td>Independent, project-based professional contribution.</td>
                <td>
                  Scope, milestones, fee, payment schedule, revisions, intellectual property, confidentiality and
                  cancellation terms.
                </td>
              </tr>
              <tr>
                <th scope="row">Affiliate / referral partner</th>
                <td>Introductions or promotion under a defined partner arrangement.</td>
                <td>
                  Eligible referrals, attribution, commission trigger, payout timing, exclusions, disclosure obligations
                  and termination terms.
                </td>
              </tr>
              <tr>
                <th scope="row">Campus ambassador</th>
                <td>Campus outreach and community-building responsibilities.</td>
                <td>
                  Expected activities, time commitment, support, recognition, incentives if any, duration and
                  certificate criteria if offered.
                </td>
              </tr>
              <tr>
                <th scope="row">Employment</th>
                <td>Role-based work, subject to an actual vacancy and formal offer.</td>
                <td>
                  Job description, compensation, work location, reporting, probation, working hours, benefits and
                  applicable policies.
                </td>
              </tr>
              <tr>
                <th scope="row">Institutional collaboration</th>
                <td>An agreed activity between ORIGENNT and an institution or organisation.</td>
                <td>
                  Authorised representatives, objectives, responsibilities, data handling, costs and written agreement.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="career-terms-note">
          <strong>Important:</strong> Do not pay an individual claiming to represent ORIGENNT or rely on verbal
          promises. Verify any programme fee or commercial commitment through official channels and obtain the
          applicable terms in writing. Applying does not guarantee a job, internship, project, commission, incentive,
          certificate or income.
        </p>
      </div>
    </section>
  );
}
