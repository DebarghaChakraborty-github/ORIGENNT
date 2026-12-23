import Link from "next/link";
import type { Metadata } from "next";
import SidebarShell from "@/components/layout/SidebarShell";
import { RevealObserver } from "@/components/ui/Reveal";
import LegacyRazorpayScript from "@/components/integrations/LegacyRazorpayScript";
import { libreBaskerville } from "@/lib/fonts/libre-baskerville";
import { outfit300to900 } from "@/lib/fonts/outfit-300-900";
import { web3formsKey } from "@/lib/web3forms";
import s from "./page.module.css";
import AuditApp from "./_components/AuditApp";
import AuditButton from "./_components/AuditButton";
import AuditEffects from "./_components/AuditEffects";

// <head> of the old growth-leak-audit.html, word for word.
export const metadata: Metadata = {
  alternates: { canonical: "https://origennt.com/growth-leak-audit" },
  title: "Growth Leak Audit | ORIGENNT Private Limited",
  description:
    "Identify hidden revenue drains with ORIGENNT's 47-point Growth Leak Audit for MSMEs. Get a 15-page executive report on hiring, ops, and scalability. Apply free.",
  keywords:
    "Strategic Management Consulting, Global Business Advisory, Corporate Strategy Development, Management Consultancy Firms, Executive Leadership Consulting, Business Model Innovation, Strategic Planning Services, Change Management Consulting, Enterprise Growth Strategy, Competitive Intelligence, Market Entry Strategy India, Corporate Restructuring, Performance Management, Strategic Execution, Value Chain Analysis, Business Resilience Planning, Crisis Management Consulting, Mergers and Acquisitions Advisory, Portfolio Management, Corporate Governance, Risk Management Strategy, ESG Strategy Consulting, Sustainability Management, Digital Strategy, Board Advisory Services, Turnaround Strategy, Profitability Improvement, Market Expansion Advisory, Capability Building, Organizational Design, Workforce Transformation Strategy, HR Transformation Consulting, Strategic Human Capital Management, Talent Management Solutions, People Operations, Future of Work Advisory, Workforce Resilience, Employee Experience Design, HR Analytics Services, Organizational Culture Transformation, Leadership Development Programs, Executive Coaching, Compensation and Benefits Strategy, Payroll Management Solutions, Statutory Compliance Services, Industrial Relations Consulting, HR Outsourcing, Managed Service Provider, Recruitment Process Outsourcing, Talent Pipeline Development, Skills Gap Analysis, Upskilling and Reskilling Strategy, Employer Branding, Workforce Diversity and Inclusion, Agile HR, People Strategy Consulting, Employee Retention Strategies, HR Technology Implementation, Global Mobility Services, HR Audit Services, Executive Search Firm, Leadership Hiring, C-Suite Recruitment, Technical Recruitment, BFSI Staffing Solutions, IT Recruitment Agency, Manufacturing Sector Hiring, Healthcare Executive Search, Retail Talent Acquisition, Logistics Workforce Solutions, Industrial Staffing, Contract Staffing, Permanent Recruitment, Bulk Hiring Solutions, Campus Recruitment Management, Headhunting Services, Talent Sourcing Strategy, Recruitment Marketing, Specialized Search Firm, ITES Recruitment, Fintech Staffing, Executive Placement, Workforce Deployment, High-Volume Hiring, Global Talent Sourcing, Niche Skill Recruitment, Startup Founders Hiring, SME Recruitment Support, Professional Staffing Services, Recruitment Consulting India, AI-Driven Business Consulting, Digital Transformation Strategy, Enterprise AI Integration, Intelligent Operations, Automation Strategy, Data-Driven Decision Making, AI-Powered Recruitment, Predictive Workforce Analytics, Digital Enterprise Advisory, Business Process Re-engineering, Robotic Process Automation Consulting, Smart Manufacturing Consulting, Industry 4.0 Strategy, Tech-Enabled Consulting, Digital Workforce Management, Cloud Transformation, Cybersecurity Strategy, IT Infrastructure Advisory, Digital Capability Maturity, Business Intelligence Solutions, Knowledge Management Systems, Machine Learning for Business, AI Implementation Roadmap, Digital Maturity Assessment, Innovation Management, Enterprise Resource Planning Strategy, Operational Excellence Consulting, Lean Six Sigma Implementation, Supply Chain Optimization, Procurement Strategy, Logistics Management Consulting, Manufacturing Operations Excellence, Productivity Improvement, Quality Management Systems, Cost Optimization Services, Just-in-Time Strategy, Total Quality Management, Asset Management, Operations Strategy, Inventory Management, Distribution Strategy, Facility Management Consulting, Industrial Workforce Optimization, Process Standardization, Workflow Automation, Operational Risk Assessment, Sustainable Operations, Supply Chain Resilience, Startup Scaling Consulting, SME Growth Advisory, Emerging Industry Consulting, Fintech Advisory, EdTech Business Strategy, E-commerce Operations Consulting, Renewable Energy Strategy, Agritech Consulting, Smart City Advisory, Global Capability Centers Setup, Fractional COO Services, Venture Growth Consulting, Entrepreneurial Support Services, Scalable Business Solutions, Cross-Border Business Advisory, India Entry Services, Bhubaneswar Business Hub Consulting, Odisha Industrial Growth, Tier 2 City Enterprise Development, Startup Ecosystem Support, Best management consulting firm in India, Top HR transformation consultants Bhubaneswar, Strategic business partner for SMEs, Professional workforce solutions Odisha, AI-integrated consulting services India, Global executive search partners, Management consultancy for startups, Operational strategy for manufacturing units, Comprehensive payroll compliance India, Corporate training and development services, Leading business advisory firm Bhubaneswar, Strategic talent acquisition for IT firms, Enterprise scalability experts, Workforce intelligence solutions, Management consulting Odisha, Professional recruitment services India, Global workforce transformation partners.",
  openGraph: {
    title: "Origennt – Management Consulting Services",
    description: "Professional recruitment, training, staffing and HR consulting services across India.",
    url: "https://origennt.com/growth-leak-audit",
    type: "website",
  },
};

/** /growth-leak-audit (was growth-leak-audit.html). Generated by scripts/scaffold-page.mjs, then reviewed. */
export default function Page() {
  return (
    <>
      <LegacyRazorpayScript />
      <SidebarShell classes="compact" overlay="overlay-m" active="/growth-leak-audit" />
      <div className={`main ${s.growthLeakAuditPage} ${libreBaskerville.variable} ${outfit300to900.variable}`}>
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-left">
            <div className="topbar-links">
              <Link href="/management-consulting" className="topbar-link">
                Consulting
              </Link>{" "}
              <Link href="/talent-acquisition" className="topbar-link">
                Talent
              </Link>{" "}
              <Link href="/payroll-compliance" className="topbar-link">
                Compliance
              </Link>{" "}
              <Link href="/about" className="topbar-link">
                About
              </Link>
            </div>
            <span className="topbar-badge">Growth Leak Audit</span>
          </div>
          <AuditButton className="topbar-cta" scrollTo="apply">
            Apply Free →
          </AuditButton>
        </header>
        {/* BREADCRUMB */}
        <div className="breadcrumb" style={{ marginTop: "64px" }}>
          <a href="/">Home</a> <span className="breadcrumb-sep">›</span>{" "}
          <span className="breadcrumb-current">Growth Leak Audit</span>
        </div>
        {/* HERO */}
        <section className="hero">
          <div className="hero-bg"></div>
          <div className="hero-glow"></div>
          <div className="hero-inner">
            <div className="hero-eyebrow">
              <div className="hero-eyebrow-line"></div>
              <div className="hero-eyebrow-text">ORIGENNT · Growth Leak Audit · 2026</div>
              <div className="hero-eyebrow-line"></div>
            </div>
            <h1 className="hero-h1">
              Your Business Is Bleeding
              <br />
              <em>₹4–15 Lakh</em> Every Month.
              <br />
              You Just Can't See Where.
            </h1>
            <p className="hero-sub">
              82% of MSMEs have at least one silent execution leak draining revenue, talent, and time. We find yours —
              with a structured 47-point audit. Free to apply. ₹499 to unlock your report.
            </p>
            <div className="hero-acts">
              <AuditButton className="btn-red" scrollTo="apply">
                Find My Leak — Free →
              </AuditButton>{" "}
              <AuditButton className="btn-ghost-w" scrollTo="how">
                How It Works
              </AuditButton>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "28px",
                justifyContent: "center",
                marginTop: "22px",
                flexWrap: "wrap",
                opacity: "0",
                animation: "fu .9s .56s var(--ease) forwards",
              }}
            >
              <p className="hero-note">
                Application is <span>100% free</span> · No card required
              </p>
              <div style={{ width: "1px", height: "16px", background: "rgba(255,255,255,.12)" }}></div>
              <p className="hero-note">
                Premium report — <span>₹499 one-time</span>
              </p>
              <div style={{ width: "1px", height: "16px", background: "rgba(255,255,255,.12)" }}></div>
              <p className="hero-note">
                <span>320+</span> audits completed
              </p>
            </div>
          </div>
          <div className="hero-strip">
            <div className="hs-cell">
              <div className="hsc-n">
                82
                <sup>%</sup>
              </div>
              <div className="hsc-l">MSMEs have at least one hidden execution leak</div>
            </div>
            <div className="hs-cell">
              <div className="hsc-n">
                67
                <sup>%</sup>
              </div>
              <div className="hsc-l">Of business failures originate in the workforce layer</div>
            </div>
            <div className="hs-cell">
              <div className="hsc-n">
                3.4
                <sup>×</sup>
              </div>
              <div className="hsc-l">Faster growth with structured execution systems</div>
            </div>
            <div className="hs-cell">
              <div className="hsc-n">₹499</div>
              <div className="hsc-l">To unlock your complete executive audit report</div>
            </div>
          </div>
        </section>
        {/* MARQUEE */}
        <div className="marquee-wrap">
          <div className="marquee-track">
            <span className="marquee-item">
              Hiring Efficiency Analysis <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Workforce Gap Detection <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Operational Leak Mapping <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Scalability Readiness Score <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Growth Infrastructure Assessment <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Executive Recommendations <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              47 Execution Indicators <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              MSME-Benchmarked Report <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Hiring Efficiency Analysis <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Workforce Gap Detection <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Operational Leak Mapping <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Scalability Readiness Score <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Growth Infrastructure Assessment <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              Executive Recommendations <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              47 Execution Indicators <span className="marquee-sep">·</span>
            </span>{" "}
            <span className="marquee-item">
              MSME-Benchmarked Report <span className="marquee-sep">·</span>
            </span>
          </div>
        </div>
        {/* URGENCY */}
        <div className="urgency-strip">
          <div className="us-dot"></div>
          <div className="us-text">
            ⚠️ Most businesses discover their growth leak only after losing ₹4–15 lakh in invisible operational drain
            per month. The audit takes 12 minutes.
          </div>
          <AuditButton as="a" href="#apply" className="us-cta" scrollTo="apply" preventDefault>
            Apply Free →
          </AuditButton>
        </div>
        {/* HOW IT WORKS */}
        <section className="how-section reveal" id="how">
          <div className="chip">How ORIGENNT Works</div>
          <h2 className="D">
            Five phases. One
            <br />
            complete <em>picture.</em>
          </h2>
          <p className="body-t" style={{ maxWidth: "580px", marginTop: "14px" }}>
            Not a generic questionnaire. A structured business intelligence process designed by management consultants —
            delivered at a price accessible to every MSME.
          </p>
          <div className="how-grid">
            <div className="how-step">
              <div className="how-step-num">01</div>
              <span className="how-step-icon">🔍</span>
              <div className="how-step-title">Business Discovery</div>
              <div className="how-step-desc">
                You complete our structured business intake — covering workforce structure, operational processes,
                revenue systems, and growth challenges. 12 minutes. No fluff, no generic questions.
              </div>
            </div>
            <div className="how-step">
              <div className="how-step-num">02</div>
              <span className="how-step-icon">📉</span>
              <div className="how-step-title">Growth Leak Mapping</div>
              <div className="how-step-desc">
                Our analytical framework maps your responses against 47 execution indicators across three layers —
                workforce, operations, and growth. Leaks are identified by severity and cascade impact.
              </div>
            </div>
            <div className="how-step">
              <div className="how-step-num">03</div>
              <span className="how-step-icon">⚡</span>
              <div className="how-step-title">Operational Scoring</div>
              <div className="how-step-desc">
                {
                  "Each execution layer receives a scored assessment — Digital Presence, Website Effectiveness, Hiring & Workforce, Operational Efficiency, and Growth & Scaling. Benchmarked against Indian MSME data."
                }
              </div>
            </div>
            <div className="how-step">
              <div className="how-step-num">04</div>
              <span className="how-step-icon">🧠</span>
              <div className="how-step-title">Strategic Analysis</div>
              <div className="how-step-desc">
                The ORIGENNT team reviews your scored profile and layers strategic analysis — identifying which
                execution failures are root causes versus symptoms, and which to address first for maximum impact.
              </div>
            </div>
            <div className="how-step wide">
              <div className="how-step-num">05</div>
              <span className="how-step-icon">📑</span>
              <div className="how-step-title">{"Report Generation & Secure Delivery"}</div>
              <div className="how-step-desc">
                A 15-page executive audit report is generated — covering your complete growth leak map, scored execution
                layers, competitive benchmarks, and a prioritised action framework. Authenticate your email, complete
                payment, and access your report securely. Your signed download link is valid for 72 hours and 2
                downloads. A GST invoice is issued automatically on payment.
              </div>
            </div>
          </div>
        </section>
        {/* AUDIT FEATURES */}
        <section className="features-section reveal" id="features">
          <div className="chip">Audit Coverage</div>
          <h2 className="D">
            What we <em>actually</em> audit.
          </h2>
          <p className="body-t" style={{ maxWidth: "580px", marginTop: "14px" }}>
            Six execution dimensions. Every one a documented source of business underperformance in Indian MSMEs and
            SMEs.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <div className="feature-title">Hiring Efficiency Analysis</div>
              <div className="feature-desc">
                We map your entire hiring process — criteria consistency, time-to-fill, offer acceptance rate, and
                90-day retention. Identifies where your talent acquisition system is creating drag.
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔭</div>
              <div className="feature-title">Workforce Gap Detection</div>
              <div className="feature-desc">
                Role-level analysis of capability gaps — skills your team lacks, accountability structures that don't
                exist, and managerial spans that exceed effective control. Measured, not estimated.
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💧</div>
              <div className="feature-title">Operational Leak Identification</div>
              <div className="feature-desc">
                Process mapping against documentation reality. Where are tasks done from memory versus system? Where
                does work disappear? What is your operational debt costing you monthly?
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📐</div>
              <div className="feature-title">Scalability Readiness</div>
              <div className="feature-desc">
                Can your current operational architecture support 2× headcount? 3× revenue? We assess whether your
                systems are built to scale or built to strain — and what breaks first.
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏗️</div>
              <div className="feature-title">Growth Infrastructure Score</div>
              <div className="feature-desc">
                Do your revenue systems, performance measurement frameworks, and compensation structures support growth
                — or actively cap it? Scored against 18 growth infrastructure indicators.
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <div className="feature-title">Executive Recommendations</div>
              <div className="feature-desc">
                Not a list of observations. A prioritised action framework — which three things to fix first, why that
                sequence matters, and what the structural change looks like in practice for your business.
              </div>
            </div>
          </div>
        </section>
        {/* REPORT PREVIEW */}
        <section className="preview-section reveal">
          <div className="preview-layout">
            <div>
              <div className="chip w">Report Preview</div>
              <h3 className="preview-cta-col" style={{ display: "block" }}>
                <div
                  style={{
                    fontFamily: "'Libre Baskerville',serif",
                    fontSize: "clamp(26px,3vw,42px)",
                    fontWeight: "400",
                    color: "var(--white)",
                    lineHeight: "1.2",
                    marginBottom: "18px",
                  }}
                >
                  Your report.
                  <br />
                  <em style={{ fontStyle: "italic", color: "rgba(255,255,255,.3)" }}>Prepared.</em>
                  <br />
                  Ready to unlock.
                </div>
              </h3>
              <p
                style={{
                  fontSize: "15px",
                  fontWeight: "300",
                  color: "rgba(255,255,255,.4)",
                  lineHeight: "1.8",
                  marginBottom: "32px",
                }}
              >
                A preview of the executive report format. Apply and authenticate to see your business data fully
                rendered.
              </p>
              <div>
                <div className="pfl-item">15 pages of executive-grade analysis</div>
                <div className="pfl-item">6 execution dimension scores with benchmarks</div>
                <div className="pfl-item">Prioritised action framework (top 3 interventions)</div>
                <div className="pfl-item">Competitive positioning against Indian MSME averages</div>
                <div className="pfl-item">Signed secure PDF — 72-hour access window</div>
                <div className="pfl-item">GST invoice issued on payment confirmation</div>
              </div>
            </div>
            <div></div>
          </div>
          <div className="preview-report reveal" style={{ transitionDelay: ".1s" }}>
            <div className="preview-report-header">
              <div>
                <div className="preview-co">ORIGENNT · Growth Leak Audit · Executive Report</div>
                <div className="preview-title">
                  Operational Intelligence Summary
                  <br />— [Your Business Name]
                </div>
              </div>
              <div className="preview-stamp">
                CONFIDENTIAL
                <br />
                REPORT ID: GLA-2026-XXXX
                <br />
                GENERATED: PENDING PAYMENT
              </div>
            </div>
            <div className="preview-metric-row">
              <div className="preview-metric">
                <div className="preview-metric-n red">67</div>
                <div className="preview-metric-l">Hiring Efficiency Score</div>
              </div>
              <div className="preview-metric">
                <div className="preview-metric-n">43</div>
                <div className="preview-metric-l">Process Maturity Score</div>
              </div>
              <div className="preview-metric">
                <div className="preview-metric-n">72</div>
                <div className="preview-metric-l">Growth Infrastructure</div>
              </div>
            </div>
            <div>
              <div className="preview-bar-row">
                <div className="preview-bar-top">
                  <span className="preview-bar-label">Workforce Execution</span>
                  <span className="preview-bar-val">67/100</span>
                </div>
                <div className="preview-bar-track">
                  <div className="preview-bar-fill" id="pb1"></div>
                </div>
              </div>
              <div className="preview-bar-row">
                <div className="preview-bar-top">
                  <span className="preview-bar-label">Operational Systems</span>
                  <span className="preview-bar-val">43/100</span>
                </div>
                <div className="preview-bar-track">
                  <div className="preview-bar-fill teal" id="pb2"></div>
                </div>
              </div>
              <div className="preview-bar-row">
                <div className="preview-bar-top">
                  <span className="preview-bar-label">Growth Infrastructure</span>
                  <span className="preview-bar-val">72/100</span>
                </div>
                <div className="preview-bar-track">
                  <div className="preview-bar-fill gold" id="pb3"></div>
                </div>
              </div>
              <div className="preview-bar-row">
                <div className="preview-bar-top">
                  <span className="preview-bar-label">Delegation Effectiveness</span>
                  <span className="preview-bar-val">38/100</span>
                </div>
                <div className="preview-bar-track">
                  <div className="preview-bar-fill" id="pb4"></div>
                </div>
              </div>
              <div className="preview-bar-row">
                <div className="preview-bar-top">
                  <span className="preview-bar-label">Scalability Readiness</span>
                  <span className="preview-bar-val">55/100</span>
                </div>
                <div className="preview-bar-track">
                  <div className="preview-bar-fill teal" id="pb5"></div>
                </div>
              </div>
            </div>
            <div className="preview-blur-overlay">
              <div className="preview-lock-msg">🔒 Full report unlocks after authentication and payment</div>
            </div>
          </div>
        </section>
        {/* META RIBBON */}
        <div className="meta-ribbon">
          <div className="mc-r">
            <div className="mc-r-lbl">Audits Completed</div>
            <div className="mc-r-val">320+</div>
          </div>
          <div className="mc-r">
            <div className="mc-r-lbl">Avg Monthly Leak Found</div>
            <div className="mc-r-val">₹4.2L</div>
          </div>
          <div className="mc-r">
            <div className="mc-r-lbl">Report Delivery</div>
            <div className="mc-r-val">48–72 hrs</div>
          </div>
          <div className="mc-r">
            <div className="mc-r-lbl">Application Cost</div>
            <div className="mc-r-val">₹0</div>
          </div>
          <div className="mc-r">
            <div className="mc-r-lbl">Report Unlock</div>
            <div className="mc-r-val">₹499</div>
          </div>
        </div>
        {/* PRICING */}
        <section className="pricing-section reveal" id="pricing">
          <div className="chip">Access</div>
          <h2 className="D">
            Transparent.
            <br />
            Simple. <em>No surprises.</em>
          </h2>
          <p className="body-t" style={{ maxWidth: "520px", marginTop: "14px" }}>
            Application is free. Report access is ₹499. That's the complete pricing structure — no subscriptions, no
            upsells, no hidden charges.
          </p>
          <div className="pricing-cards">
            <div className="pricing-card">
              <div className="pricing-badge free">Audit Application</div>
              <div className="pricing-name">Free Application</div>
              <div className="pricing-price">
                ₹<span style={{ fontSize: "56px" }}>0</span>
              </div>
              <div className="pricing-period">No card required · Takes 12 minutes</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-feats">
                <li className="pricing-feat">Complete business discovery intake</li>
                <li className="pricing-feat">Workforce structure analysis</li>
                <li className="pricing-feat">Operational process mapping</li>
                <li className="pricing-feat">Growth challenge identification</li>
                <li className="pricing-feat">Application confirmation via email</li>
                <li className="pricing-feat">Report generation within 48–72 hours</li>
                <li className="pricing-feat">Email notification when report is ready</li>
              </ul>
              <AuditButton className="pricing-cta dark" scrollTo="apply">
                Apply Now — Free
              </AuditButton>
            </div>
            <div className="pricing-card premium">
              <div className="pricing-badge prem">Executive Report</div>
              <div className="pricing-name">Premium Report Access</div>
              <div className="pricing-price">
                <sup>₹</sup>
                499
              </div>
              <div className="pricing-period">One-time · Permanent access · Instant delivery after payment</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-feats">
                <li className="pricing-feat">Everything in free application</li>
                <li className="pricing-feat">15-page executive audit report</li>
                <li className="pricing-feat">Hiring Efficiency Score (benchmarked)</li>
                <li className="pricing-feat">Workforce Gap Map with severity ranking</li>
                <li className="pricing-feat">Operational Leak Analysis (₹ impact estimate)</li>
                <li className="pricing-feat">Scalability Readiness Score</li>
                <li className="pricing-feat">Growth Infrastructure Assessment</li>
                <li className="pricing-feat">Top 3 Priority Interventions — sequenced</li>
                <li className="pricing-feat">Signed secure PDF · 72-hour access window</li>
                <li className="pricing-feat">GST invoice via email · Razorpay secured</li>
              </ul>
              <AuditButton className="pricing-cta red-btn" openPayment>
                Unlock Report — ₹499
              </AuditButton>
            </div>
          </div>
        </section>
        {/* AUDIT FORM */}
        <section className="form-section reveal" id="apply">
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 64px" }}>
            <div className="chip" style={{ justifyContent: "center" }}>
              Apply for Your Audit
            </div>
            <h2 className="D">
              Find your leak.
              <br />
              <em>Free.</em> In 12 minutes.
            </h2>
            <p className="body-t" style={{ marginTop: "14px" }}>
              12-minute intake. 48–72 hour analysis. Premium report — unlocked for ₹499 after your email is verified.
            </p>
            <div
              style={{
                marginTop: "20px",
                padding: "16px 24px",
                background: "rgba(204,34,41,.06)",
                borderLeft: "3px solid var(--red)",
                textAlign: "left",
              }}
            >
              <p style={{ fontSize: "13px", color: "var(--gt)", lineHeight: "1.7" }}>
                <strong style={{ color: "var(--black)" }}>Prefer a quick registration first?</strong>{" "}
                <a
                  href="https://docs.google.com/forms/d/18yxj0urspzNinNcGTJ2CdXH0ApWzSGvFjh2OVaTmZ9g/edit"
                  target="_blank"
                  style={{
                    color: "var(--red)",
                    fontWeight: "600",
                    textDecoration: "none",
                    borderBottom: "1px solid var(--red)",
                  }}
                >
                  Register your interest on Google Forms →
                </a>
              </p>
            </div>
          </div>
          <AuditApp web3formsKey={web3formsKey()} />
        </section>
        {/* TESTIMONIALS */}
        <section className="testimonial-section reveal">
          <div className="chip w">What Business Owners Say</div>
          <h2 className="D W">
            The audit changes
            <br />
            what you <em>see.</em>
          </h2>
          <div className="test-grid">
            <div className="test-card">
              <div className="test-stars">
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
              </div>
              <div className="test-text">
                We thought our problem was sourcing. The ORIGENNT audit showed us the real issue — our offer acceptance
                rate was 38% because our allowance structure was 22% below market for our Cuttack office. We fixed it in
                30 days and our acceptance rate hit 79%.
              </div>
              <div className="test-author">
                <div className="ta-name">Priya Mohapatra</div>
                <div className="ta-role">Managing Director</div>
                <div className="ta-company">Regional NBFC · Odisha</div>
              </div>
            </div>
            <div className="test-card">
              <div className="test-stars">
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
              </div>
              <div className="test-text">
                The operational leak map was the most useful single document we've received as a business. We identified
                ₹4.2 lakh per month in invisible operational drain — tasks being redone, approvals with no process, and
                two compliance gaps that would have cost us significantly.
              </div>
              <div className="test-author">
                <div className="ta-name">Arjun Chatterjee</div>
                <div className="ta-role">{"Founder & CEO"}</div>
                <div className="ta-company">Manufacturing SME · West Bengal</div>
              </div>
            </div>
            <div className="test-card">
              <div className="test-stars">
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
                <span className="test-star">★</span>
              </div>
              <div className="test-text">
                For ₹499, the depth of analysis is extraordinary. Our growth infrastructure score was 41 — the audit
                showed exactly why we kept hitting a revenue plateau at ₹2.4 crore. Three structural changes later,
                we're at ₹4.1 crore in 9 months.
              </div>
              <div className="test-author">
                <div className="ta-name">Sanjay Reddy</div>
                <div className="ta-role">Co-Founder</div>
                <div className="ta-company">Services Firm · Hyderabad</div>
              </div>
            </div>
          </div>
        </section>
        {/* FAQ */}
        <section className="faq-section reveal">
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
            <div className="chip" style={{ justifyContent: "center" }}>
              Common Questions
            </div>
            <h2 className="D">
              Everything you need
              <br />
              to <em>know.</em>
            </h2>
          </div>
          <div className="faq-list">
            <div className="faq-item open">
              <button className="faq-q">
                Is the application really free? <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                Yes — completely. You complete the 12-minute business intake at no cost. No credit card required, no
                trial, no catch. The application is free because the value is in the report. The ₹499 payment is
                required only when you choose to download your completed executive audit report.
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                How long until my report is ready? <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                The ORIGENNT team analyses your intake within 48–72 business hours. You'll receive an email notification
                when your report is prepared. The payment and download are completed at that point — not before the
                report is confirmed ready.
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                Why does the report cost ₹499? <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                The ₹499 covers the analyst time required to review your business intake and generate a tailored
                executive report — not a generic template. It also creates a verified payment record, enabling us to
                issue a GST invoice, secure the download link, and maintain the integrity of the process. At ₹499, it is
                priced to be accessible to every MSME.
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                How is my download link protected? <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                After successful payment, you receive a cryptographically signed download URL. This link is tied to your
                authenticated email address, expires after 72 hours, and allows a maximum of 2 downloads. Sharing the
                URL does not grant access without your session token — enterprise-grade report security.
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                What payment methods are accepted? <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                Payment is processed through Razorpay — India's most trusted payment infrastructure. UPI, debit cards,
                credit cards, net banking, and EMI options are all available. Your card is charged only on successful
                payment authorisation — never before.
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                Is my business data confidential? <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                All business data submitted through the audit application is held under strict confidentiality. ORIGENNT
                does not share, sell, or publish business information from audit applications. All data is processed
                under DPDP Act 2023 compliance norms. Your intake data is used solely for generating your audit report.
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q">
                What happens after I read the report? <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">
                Nothing is required. The report stands alone as a complete analysis. If you choose to act on the
                recommendations, ORIGENNT offers full engagement services across workforce, operations, and growth
                execution. But there is no obligation, no automatic follow-up sales, and no pressure. The report is the
                product.
              </div>
            </div>
          </div>
        </section>
        {/* FINAL CTA */}
        <section className="final-cta-section reveal">
          <h2>
            Your execution leak
            <br />
            is costing you <em>every month.</em>
          </h2>
          <p>
            12 minutes to apply. 48 hours to analysis. ₹499 to unlock the complete picture. The cost of not knowing is
            already being paid.
          </p>
          <div className="fcs-btns">
            <AuditButton className="fcs-btn-w" scrollTo="apply">
              Apply Free — Get Audit
            </AuditButton>{" "}
            <AuditButton className="fcs-btn-ol" openPayment>
              Unlock Report — ₹499
            </AuditButton>
          </div>
        </section>
        {/* FOOTER */}
        <footer>
          <div className="footer-top">
            <div>
              <div className="fl">
                ORIGENNT
                <span>.</span>
              </div>
              <div className="footer-brand-desc">
                {
                  "Management consulting, HR advisory, talent acquisition, payroll & compliance, and learning & development for businesses across India, headquartered in Bhubaneswar, Odisha."
                }
              </div>
              <div className="footer-cin">
                ORIGENNT PRIVATE LIMITED
                <br />
                CIN: U74999OR2025PTC045xxx
                <br />
                Incorporated: 25 November 2025 · Orissa
                <br />
                Companies Act 2013
                <br />
                <a href="mailto:origennt@gmail.com" style={{ color: "rgba(255,255,255,.3)", textDecoration: "none" }}>
                  origennt@gmail.com
                </a>
              </div>
            </div>
            <div>
              <div className="footer-col-title">Consulting</div>
              <Link href="/management-consulting" className="footer-link">
                Management Consulting
              </Link>{" "}
              <Link href="/strategy" className="footer-link">
                {"Strategy & Transformation"}
              </Link>{" "}
              <Link href="/hr-analytics" className="footer-link">
                HR Analytics
              </Link>
            </div>
            <div>
              <div className="footer-col-title">HR Practice</div>
              <Link href="/talent-acquisition" className="footer-link">
                Talent Acquisition
              </Link>{" "}
              <Link href="/executive-search" className="footer-link">
                Executive Search
              </Link>{" "}
              <Link href="/payroll-compliance" className="footer-link">
                {"Payroll & Compliance"}
              </Link>{" "}
              <Link href="/learning-development" className="footer-link">
                {"Learning & Development"}
              </Link>
            </div>
            <div>
              <div className="footer-col-title">Get in Touch</div>
              <a href="mailto:origennt@gmail.com" className="footer-link">
                origennt@gmail.com
              </a>{" "}
              <a href="https://wa.me/919861168291" className="footer-link" target="_blank">
                WhatsApp Us
              </a>{" "}
              <Link href="/privacy-policy" className="footer-link">
                Privacy Policy
              </Link>{" "}
              <Link href="/contact" className="footer-link">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="fcopy">
              © 2025 Origennt Private Limited · All rights reserved · Registered under Companies Act 2013 ·
              Bhubaneswar, Odisha
            </div>
            <div className="footer-social">
              <a href="https://wa.me/919861168291" className="fsoc" target="_blank">
                💬
              </a>{" "}
              <a href="mailto:origennt@gmail.com" className="fsoc">
                ✉
              </a>{" "}
              <a href="#" className="fsoc">
                in
              </a>
            </div>
          </div>
        </footer>
      </div>
      <RevealObserver visibleClass="vis" threshold={0.08} />
      <AuditEffects />
    </>
  );
}
