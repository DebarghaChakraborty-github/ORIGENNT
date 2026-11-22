import Link from "next/link";

// CANDIDATE PRIVACY
export default function CandidatePrivacy() {
  return (
    <section className="career-privacy-section" id="candidate-privacy" aria-labelledby="candidate-privacy-title">
      <div className="container career-privacy-inner">
        <div>
          <span className="career-overline">{"CANDIDATE PRIVACY & SAFETY"}</span>
          <h2 id="candidate-privacy-title">
            Your information should
            <br />
            <em>have a clear purpose.</em>
          </h2>
        </div>
        <div className="career-privacy-copy">
          <p>
            Use the application form to share information relevant to evaluating your profile and responding to you. Do
            not submit Aadhaar or other identity numbers, bank details, passwords, private account credentials, or
            confidential information belonging to a client, employer or institution.
          </p>
          <p>
            Access should be limited to people handling the application and related opportunity. For details on how
            personal information is handled, read the <Link href="/privacy-policy">ORIGENNT Privacy Policy</Link>. If
            you need to correct or withdraw an application, contact{" "}
            <a href="mailto:careers@origennt.com">careers@origennt.com</a>.
          </p>
          <p>
            We aim to acknowledge applications through the configured form workflow. A confirmation means the form
            service accepted the submission; it does not mean the application has been reviewed or shortlisted.
          </p>
        </div>
      </div>
    </section>
  );
}
