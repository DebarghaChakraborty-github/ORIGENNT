import CareerApplicationForm from "../_components/CareerApplicationForm";
// CAREER APPLICATION
export default function CareerApplication({ accessKey }: { accessKey: string }) {
  return (
    <section className="section career-application-section" id="career-application">
      <div className="container career-application-grid">
        <div className="career-application-copy reveal">
          <div className="section-kicker">Career application desk</div>
          <h2>
            Start with a
            <br />
            <em>conversation.</em>
            <br />
          </h2>
          <p className="section-intro">
            Use this form for freelance and specialist work, employment opportunities, institutional collaboration or an
            open application. Paid internship applications are handled through Launchpad; affiliate applicants should
            use the dedicated affiliate page.
          </p>
          <div className="career-contact-card">
            <span className="career-contact-icon">✉</span>
            <div>
              <b>Careers team</b>
              <a href="mailto:careers@origennt.com">careers@origennt.com</a>
              <small>Application enquiries and professional introductions.</small>
            </div>
          </div>
          <div className="career-privacy-note">
            Share only information relevant to your application. Do not include identity numbers, bank details,
            passwords or confidential client information. Submitting this form does not guarantee selection or
            engagement.
          </div>
        </div>
        <CareerApplicationForm
          accessKey={accessKey}
          after={
            <>
              <p className="career-form-footnote">
                Your application will be sent through the configured form service. Submission does not guarantee an
                interview, placement, project, commission or employment offer.
              </p>
              <input name="replyto" type="hidden" value="email" />
            </>
          }
        >
          <div className="career-form-overline">ORIGENNT · CAREERS</div>
          <h3>Tell us about yourself</h3>
          <p>Fields marked with an asterisk are required. Please be specific about the contribution you can make.</p>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="career-name">Full name *</label>
              <input autoComplete="name" id="career-name" maxLength={120} name="name" required type="text" />
            </div>
            <div className="form-field">
              <label htmlFor="career-email">Email address *</label>
              <input autoComplete="email" id="career-email" maxLength={180} name="email" required type="email" />
            </div>
            <div className="form-field">
              <label htmlFor="career-phone">Phone / WhatsApp *</label>
              <input autoComplete="tel" id="career-phone" maxLength={30} name="phone" required type="tel" />
            </div>
            <div className="form-field">
              <label htmlFor="career-location">Current city / country *</label>
              <input
                autoComplete="address-level2"
                id="career-location"
                maxLength={120}
                name="location"
                required
                type="text"
              />
            </div>
            <div className="form-field full">
              <label htmlFor="career-pathway">Preferred pathway *</label>
              <select id="career-pathway" name="application_pathway" required defaultValue="">
                <option disabled value="">
                  Select the route that fits
                </option>
                <option>Paid Internship (Launchpad)</option>
                <option>Affiliate / Referral Partner</option>
                <option>Freelancer / Specialist</option>
                <option>Employment / Career Opportunity</option>
                <option>Campus Ambassador</option>
                <option>Campus / Ecosystem Partnership</option>
                <option>Other / Open Application</option>
              </select>
              <small>
                For internships, use Launchpad. For affiliate partnerships, use the dedicated affiliate page.
              </small>
            </div>
            <div className="form-field">
              <label htmlFor="career-experience">Experience level *</label>
              <select id="career-experience" name="experience_level" required defaultValue="">
                <option disabled value="">
                  Select level
                </option>
                <option>Student / Early career</option>
                <option>0–2 years</option>
                <option>3–5 years</option>
                <option>6–10 years</option>
                <option>10+ years</option>
                <option>Institution / Organisation</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="career-domain">Primary skill / domain *</label>
              <select id="career-domain" name="primary_domain" required defaultValue="">
                <option disabled value="">
                  Select domain
                </option>
                <option>Business Development / Sales</option>
                <option>Management Consulting / Strategy</option>
                <option>Operations / Project Management</option>
                <option>Human Resources / Recruitment</option>
                <option>Finance / Accounts / Compliance</option>
                <option>Technology / Software / Automation</option>
                <option>Marketing / Content / Design</option>
                <option>Research / Analytics / Data</option>
                <option>{"Training / Learning & Development"}</option>
                <option>Campus / Institutional Partnership</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-field full">
              <label htmlFor="career-link">LinkedIn, CV or portfolio link</label>
              <input id="career-link" maxLength={500} name="profile_link" placeholder="https://…" type="url" />
              <small>Use a shareable link; no passwords or private access credentials.</small>
            </div>
            <div className="form-field full">
              <label htmlFor="career-availability">Availability / preferred engagement</label>
              <select id="career-availability" name="availability">
                <option>Immediately</option>
                <option>Within 2–4 weeks</option>
                <option>Within 1–3 months</option>
                <option>Part-time / flexible</option>
                <option>Project-based only</option>
                <option>Exploring future opportunities</option>
              </select>
            </div>
            <div className="form-field full">
              <label htmlFor="career-message">What can you contribute, and what are you looking for? *</label>
              <textarea
                id="career-message"
                maxLength={3000}
                minLength={30}
                name="message"
                placeholder="Mention relevant skills, examples of work, the problems you can help solve, your preferred pathway and what a good engagement would look like."
                required
              />
              <small>Minimum 30 characters. Concrete examples help us assess relevance.</small>
            </div>
            <div className="form-field full career-consent">
              <label className="career-checkbox-label">
                <input
                  name="privacy_consent"
                  required
                  type="checkbox"
                  defaultValue="I consent to ORIGENNT using these details to assess and respond to my application."
                />
                <span>I consent to ORIGENNT using these details to assess and respond to my application. *</span>
              </label>
            </div>
          </div>
        </CareerApplicationForm>
      </div>
    </section>
  );
}
