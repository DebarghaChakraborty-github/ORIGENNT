import Link from "next/link";

// SEARCH-READY BUSINESS QUESTIONS
export default function BusinessQuestions() {
  return (
    <section className="section paper" id="business-questions">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Business questions</div>
            <h2>
              Looking for a business
              <br />
              consultant or service?
            </h2>
            <p className="section-intro">
              Clear answers for common business, consulting, startup, registration, HR, operations and technology
              requirements.
            </p>
          </div>
          <Link href="/contact-us" style={{ color: "var(--red)" }}>
            Ask ORIGENNT →
          </Link>
        </div>
        <div className="question-grid">
          <details className="question-card reveal">
            <summary>What does ORIGENNT do?</summary>
            <p>
              ORIGENNT provides management consulting and business enablement across strategy, organisation, operations,
              workforce, HR, technology, analytics, transformation and execution.
            </p>
          </details>
          <details className="question-card reveal delay-1">
            <summary>Is ORIGENNT a management consulting firm?</summary>
            <p>
              Yes. ORIGENNT positions its core practice around management consulting, business strategy, operating
              structure, workforce systems and execution enablement.
            </p>
          </details>
          <details className="question-card reveal delay-2">
            <summary>Does ORIGENNT support startups and MSMEs?</summary>
            <p>
              Yes. The website is structured for founders, startups, MSMEs, growing businesses, functional leaders and
              established organisations seeking structured business support.
            </p>
          </details>
          <details className="question-card reveal">
            <summary>Does ORIGENNT help with business registration?</summary>
            <p>
              Yes. ORIGENNT provides business registration and startup support, including guidance around choosing an
              appropriate business structure and organising the setup process.
            </p>
          </details>
          <details className="question-card reveal delay-1">
            <summary>Where is ORIGENNT based?</summary>
            <p>
              ORIGENNT is headquartered in Bhubaneswar, Odisha, India, and is positioned to work with organisations
              across India.
            </p>
          </details>
          <details className="question-card reveal delay-2">
            <summary>What HR and workforce services are available?</summary>
            <p>
              ORIGENNT's business-facing scope includes HR consulting, workforce strategy, organisation architecture,
              recruitment and talent acquisition, payroll and compliance, analytics and learning.
            </p>
          </details>
          <details className="question-card reveal">
            <summary>Can ORIGENNT help with digital transformation and automation?</summary>
            <p>
              Yes. The consulting framework includes technology and digital enablement, business systems, automation,
              platform integration, analytics and execution support.
            </p>
          </details>
          <details className="question-card reveal delay-1">
            <summary>How can a company contact ORIGENNT?</summary>
            <p>
              Use the enquiry form on this page or the configured WhatsApp and social channels. The website is designed
              as a direct route to a consulting conversation.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
