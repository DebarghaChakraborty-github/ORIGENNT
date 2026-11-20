import Link from "next/link";

// BUSINESS SERVICES / SEARCH DISCOVERY
export default function BusinessServices() {
  return (
    <section className="section" id="business-services">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Business services</div>
            <h2>
              One firm for the
              <br />
              problems behind growth.
            </h2>
            <p className="section-intro">
              {" "}
              ORIGENNT works with founders, startups, MSMEs, established organisations and functional leaders on
              business strategy, management consulting, operations, workforce and HR systems, recruitment, payroll and
              compliance, digital transformation, analytics, automation, business systems, training and execution. We
              are headquartered in Bhubaneswar, Odisha and work with organisations across India.{" "}
            </p>
          </div>
          <Link
            href="/contact-us"
            className="ghost-button"
            style={{ color: "#111", borderColor: "var(--line)", background: "#fff" }}
          >
            Discuss a requirement →
          </Link>
        </div>
        <div className="seo-service-grid">
          <a className="seo-service-card reveal" href="#services">
            <strong>Management Consulting</strong>
            <span>Strategy, transformation, organisation and operating-model advisory.</span>
          </a>{" "}
          <a className="seo-service-card reveal delay-1" href="#services">
            <strong>{"Business Strategy & Advisory"}</strong>
            <span>Strategic direction, business structure, growth and decision support.</span>
          </a>{" "}
          <a className="seo-service-card reveal delay-2" href="#services">
            <strong>Operations Consulting</strong>
            <span>Process architecture, operating systems, workflows and execution enablement.</span>
          </a>{" "}
          <a className="seo-service-card reveal" href="#services">
            <strong>{"HR Consulting & Workforce Strategy"}</strong>
            <span>Organisation design, workforce planning, role systems and people architecture.</span>
          </a>{" "}
          <a className="seo-service-card reveal delay-1" href="#services">
            <strong>{"Recruitment & Talent Acquisition"}</strong>
            <span>Structured hiring support, talent systems and workforce execution.</span>
          </a>{" "}
          <a className="seo-service-card reveal delay-2" href="#services">
            <strong>{"Payroll & Compliance"}</strong>
            <span>Payroll operations, compliance coordination and structured people administration.</span>
          </a>{" "}
          <a className="seo-service-card reveal" href="#services">
            <strong>Business Transformation</strong>
            <span>Transformation planning, implementation pathways and operating change.</span>
          </a>{" "}
          <a className="seo-service-card reveal delay-1" href="#services">
            <strong>{"Digital Transformation & Automation"}</strong>
            <span>Business systems, automation, platform integration and digital enablement.</span>
          </a>{" "}
          <a className="seo-service-card reveal delay-2" href="#services">
            <strong>{"CRM & ERP Consulting"}</strong>
            <span>Business-system selection, process alignment and workflow enablement.</span>
          </a>{" "}
          <a className="seo-service-card reveal" href="#dashboard">
            <strong>{"Analytics & Business Intelligence"}</strong>
            <span>Dashboards, reporting structures, analytics and decision support.</span>
          </a>{" "}
          <a className="seo-service-card reveal delay-1" href="#contact">
            <strong>{"Business Registration & Startup Support"}</strong>
            <span>
              Support for founders and growing businesses with business registration and setup needs, including Private
              Limited, LLP, OPC, Partnership and Proprietorship structures.
            </span>
          </a>{" "}
          <a className="seo-service-card reveal delay-2" href="#contact">
            <strong>{"Corporate Training & Learning"}</strong>
            <span>Capability development, employee training and practical learning programmes.</span>
          </a>
        </div>
        <div className="seo-location-line reveal">
          <span>Bhubaneswar</span>
          <span>Odisha</span>
          <span>India</span>
          <span>Pan-India business support</span>
          <span>Consulting · HR · Operations · Technology · Analytics</span>
        </div>
      </div>
    </section>
  );
}
