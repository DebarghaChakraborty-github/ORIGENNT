import Link from "next/link";
import type { Metadata } from "next";
import { playfairDisplay } from "@/lib/fonts/playfair-display";
import { dmMono } from "@/lib/fonts/dm-mono";
import { dmSans } from "@/lib/fonts/dm-sans";
import { site } from "@/lib/site";
import s from "./page.module.css";
import InsightsEffects from "./_components/InsightsEffects";

// <head> of the old insights.html, word for word.
export const metadata: Metadata = {
  alternates: { canonical: "https://origennt.com/insights" },
  title: "ORIGENNT Insights — Execution Intelligence for MSMEs & SMEs",
  description:
    "ORIGENNT Insights is a structured thinking system on MSME & SME execution. Workforce, operations, and growth frameworks. Businesses fail due to execution systems, not ideas.",
  keywords:
    "MSME execution, SME operations, workforce management, execution diagnostic, business systems, ORIGENNT insights, execution framework",
  openGraph: {
    title: "ORIGENNT Insights — Execution Intelligence for MSMEs & SMEs",
    description:
      "Structured thinking on business execution. Workforce. Operations. Growth. One diagnostic that shows where your business is broken.",
  },
  icons: { icon: [{ url: "/images/insights/favicon.svg", type: "image/svg+xml" }] },
};

/** /insights (was insights.html). Standalone page: own topbar, no sidebar. */
export default function Page() {
  return (
    <>
      {/* ════ TOPBAR ════ */}
      <header className={`topbar ${s.insightsPage} ${playfairDisplay.variable} ${dmMono.variable} ${dmSans.variable}`}>
        <div className="tb-left">
          <div className="tb-wordmark">
            ORIGENNT
            <span>.</span>
          </div>
          <div className="tb-sep"></div>
          <div className="tb-section">Insights</div>
        </div>
        <nav className="tb-right">
          <a href="#workforce" className="tb-nav-link">
            Workforce
          </a>{" "}
          <a href="#operations" className="tb-nav-link">
            Operations
          </a>{" "}
          <a href="#growth" className="tb-nav-link">
            Growth
          </a>{" "}
          <a href="#diagnostic" className="tb-nav-link">
            Diagnostic
          </a>{" "}
          <a href="#diagnostic" className="tb-diagnostic-btn">
            Execution Diagnostic →
          </a>
        </nav>
      </header>
      {/* ════ HERO ════ */}
      <section className="hero">
        <div className="hero-main">
          <div className="hero-left">
            <div>
              <div className="h-overline">Structured Intelligence</div>
              <h1 className="hero-h1">
                {" "}
                Orígennt
                <br /> <em>Insights.</em>
              </h1>
              <p className="hero-tagline">
                {" "}
                {"A structured thinking system on MSME & SME execution."}
                <br /> Workforce, operations, and growth — analyzed as systems.
                <br />
                <br /> <strong>Businesses fail due to execution systems, not ideas.</strong>
              </p>
              <div className="hero-acts">
                <a href="#insights" className="btn-p">
                  Read Insights
                </a>{" "}
                <a href="#diagnostic" className="btn-s">
                  Get Execution Diagnostic
                </a>
              </div>
            </div>
            <div className="h-metric-strip">
              <div className="hm">
                <div className="hm-n">
                  3<sup>×</sup>
                </div>
                <div className="hm-l">Execution Layers Analyzed</div>
              </div>
              <div className="hm">
                <div className="hm-n">
                  82
                  <sup>%</sup>
                </div>
                <div className="hm-l">MSMEs with Execution Gaps</div>
              </div>
              <div className="hm">
                <div className="hm-n">1</div>
                <div className="hm-l">Diagnostic. One Report. Clarity.</div>
              </div>
            </div>
          </div>
          <div className="hero-right">
            <div>
              <div className="h-doctrine-label">Core Doctrine · ORIGENNT</div>
              <div className="h-doctrine-statement">
                {" "}
                Most businesses have <em>strategies</em>
                .
                <br />
                Few have <em>systems.</em>
              </div>
              <div className="doctrine-pillars">
                <div className="dp-row">
                  <div className="dp-num">P</div>
                  <div className="dp-content">
                    <div className="dp-title">People — Workforce Execution</div>
                    <div className="dp-desc">
                      Hiring is not recruitment. It is a system. When the system is absent, every hire is a gamble.
                    </div>
                  </div>
                </div>
                <div className="dp-row">
                  <div className="dp-num">P</div>
                  <div className="dp-content">
                    <div className="dp-title">Process — Operational Systems</div>
                    <div className="dp-desc">
                      Operations without structure don't scale. They drain. Every inefficiency compounds at growth
                      stage.
                    </div>
                  </div>
                </div>
                <div className="dp-row">
                  <div className="dp-num">P</div>
                  <div className="dp-content">
                    <div className="dp-title">Performance — Growth Execution</div>
                    <div className="dp-desc">
                      Growth that feels random is random. Without measurable execution, scaling is controlled chaos.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "40px", paddingTop: "28px", borderTop: "1px solid var(--rule)" }}>
              <div className="h-doctrine-label">This is not a blog. It is a thinking system.</div>
              <div style={{ fontSize: "13px", fontWeight: "300", color: "var(--text2)", lineHeight: "1.8" }}>
                Every article is structured around a single lens: where does execution break, and what does the system
                need to hold together?
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ════ POSITIONING LENS ════ */}
      <section className="section warm">
        <div className="sec-header-grid">
          <div>
            <div className="sec-eyebrow red" data-n="01 —">
              The Analytical Lens
            </div>
            <h2 className="sec-h">
              Every insight analyzed
              <br />
              through <em>one framework.</em>
            </h2>
          </div>
          <div>
            <p className="sec-lead">
              All ORIGENNT insights are built on a single analytical model: Workforce + Operations + Performance =
              Execution System. This is not opinion. This is structured diagnosis.
            </p>
          </div>
        </div>
        <div className="lens-block reveal">
          <div className="lens-left">
            <div
              style={{
                fontFamily: "'DM Mono',monospace",
                fontSize: "9.5px",
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color: "var(--text3)",
                marginBottom: "12px",
              }}
            >
              The Execution Equation
            </div>
            <div className="lens-formula">
              <div className="lf-block">
                <span className="lf-icon">👥</span>
                <div className="lf-label">Workforce</div>
                <div className="lf-sub">{"People & Hiring"}</div>
              </div>
              <div className="lf-op">+</div>
              <div className="lf-block">
                <span className="lf-icon">⚙️</span>
                <div className="lf-label">Operations</div>
                <div className="lf-sub">{"Process & Systems"}</div>
              </div>
              <div className="lf-op">+</div>
              <div className="lf-block">
                <span className="lf-icon">📈</span>
                <div className="lf-label">Performance</div>
                <div className="lf-sub">{"Growth & Scale"}</div>
              </div>
              <div className="lf-equals">=</div>
              <div className="lf-result">
                <span className="lf-icon">🔄</span>
                <div className="lf-label">Execution System</div>
                <div className="lf-sub">Structured. Measurable.</div>
              </div>
            </div>
            <div className="lens-principle">
              <div className="lp-quote">
                "When one layer of the execution system fails, the entire business feels broken — even if everything
                else is working."
              </div>
              <div className="lp-attr">— ORIGENNT Execution Framework, 2025</div>
            </div>
          </div>
          <div className="lens-right">
            <div className="lens-right-body">
              <p>
                The problem with MSME and SME business advice is that it exists in silos. Hiring consultants talk about
                hiring. Operations experts talk about process. Growth hackers talk about scale.{" "}
                <strong>Nobody talks about how these three systems interact — and break — together.</strong>
              </p>
              <p>
                ORIGENNT Insights is built differently. Every article, analysis, and observation on this platform is
                structured around the execution system model: how do your people systems, operational systems, and
                growth systems interact? Where do they support each other, and where does one failure cascade into two?
              </p>
              <p>
                This is <em>not a blog</em>. It is a structured intelligence platform for business owners, operators,
                and leaders who want to understand execution — not just be inspired by it.
              </p>
              <p>
                Every insight published here meets a single standard:{" "}
                <strong>
                  does it help a business leader identify a specific execution gap and understand what system is
                  responsible for it?
                </strong>{" "}
                If not, it doesn't belong here.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ════ INSIGHT CATEGORIES ════ */}
      <section className="section" id="insights">
        <div className="sec-header-grid">
          <div>
            <div className="sec-eyebrow red" data-n="02 —">
              Insight Categories
            </div>
            <h2 className="sec-h">
              Three systems.
              <br />
              Every <em>business failure</em>
              <br />
              fits one.
            </h2>
          </div>
          <div>
            <p className="sec-lead">
              ORIGENNT does not publish general business advice. Every insight is categorized by the specific execution
              layer it addresses. Find your failure. Understand your system.
            </p>
          </div>
        </div>
        <div className="cat-grid reveal" id="workforce">
          <div className="cat-card">
            <span className="cc-tag">Category · 01</span> <span className="cc-icon">👥</span>
            <div className="cc-title">Workforce Execution</div>
            <div className="cc-desc">
              Hiring, onboarding, manpower structure, and retention — analyzed as systems, not events. When workforce
              execution fails, every other system suffers.
            </div>
            <div className="cc-topics">
              <div className="cc-topic">Why MSMEs hire reactively instead of systematically</div>
              <div className="cc-topic">The cost of inconsistent hiring criteria</div>
              <div className="cc-topic">Manpower planning vs. manpower management</div>
              <div className="cc-topic">When attrition is a system problem, not a people problem</div>
            </div>
            <div className="cc-count">12 Insights Published</div>
          </div>
          <div className="cat-card" id="operations">
            <span className="cc-tag">Category · 02</span> <span className="cc-icon">⚙️</span>
            <div className="cc-title">Operational Systems</div>
            <div className="cc-desc">
              Process design, workflow efficiency, delegation frameworks, and operational debt. Operations without
              structure don't scale — they fracture.
            </div>
            <div className="cc-topics">
              <div className="cc-topic">The compounding cost of undocumented processes</div>
              <div className="cc-topic">Why SME delegation always fails at the same point</div>
              <div className="cc-topic">Operational debt vs. technical debt in services firms</div>
              <div className="cc-topic">Standard Operating Procedures that actually get followed</div>
            </div>
            <div className="cc-count">9 Insights Published</div>
          </div>
          <div className="cat-card" id="growth">
            <span className="cc-tag">Category · 03</span> <span className="cc-icon">📈</span>
            <div className="cc-title">Growth Execution</div>
            <div className="cc-desc">
              Revenue growth, scaling strategy, and performance measurement — structured as execution problems, not
              ambition problems. Growth that feels random is a systems failure.
            </div>
            <div className="cc-topics">
              <div className="cc-topic">Why revenue growth stalls at the same revenue band</div>
              <div className="cc-topic">The structural difference between growth and scale</div>
              <div className="cc-topic">Measuring execution, not just output</div>
              <div className="cc-topic">When performance management fails before it starts</div>
            </div>
            <div className="cc-count">7 Insights Published</div>
          </div>
        </div>
      </section>
      {/* ════ FEATURED INSIGHT ════ */}
      <section className="section warm">
        <div className="sec-header-grid">
          <div>
            <div className="sec-eyebrow red" data-n="03 —">
              Featured Insight
            </div>
            <h2 className="sec-h">
              The defining idea
              <br />
              behind everything
              <br />
              we <em>publish.</em>
            </h2>
          </div>
          <div>
            <p className="sec-lead">
              This is not ORIGENNT's most recent article. It is the most important one. Everything else we publish is an
              elaboration of this single idea — examined from different angles, through different systems.
            </p>
          </div>
        </div>
        <div className="featured-wrap reveal">
          <div className="fi-left">
            <div>
              <div className="fi-category">Execution Framework · Foundational</div>
              <h3 className="fi-title">
                Execution is not effort.
                <br />
                <em>It is a system.</em>
              </h3>
              <p className="fi-lead">
                Every failed MSME has stories of effort. Long hours. Hard decisions. Motivated teams. The effort was
                real. And yet, the business still failed. Not because the people stopped trying — but because the system
                they were trying within was never built. Execution is not a synonym for hard work. It is the
                architecture within which hard work produces predictable results.
              </p>
              <a href="#diagnostic" className="fi-read-btn">
                Read Full Insight <span>→</span>
              </a>
            </div>
            <div className="fi-meta">
              <span>Execution Framework</span> <span>·</span> <span>ORIGENNT Intelligence</span> <span>·</span>{" "}
              <span>2025</span>
            </div>
          </div>
          <div className="fi-right">
            <div className="fi-right-label">Core Arguments</div>
            <div className="fi-points">
              <div className="fip">
                <div className="fip-num">01</div>
                <div>
                  <div className="fip-t">Effort without system is activity, not execution</div>
                  <div className="fip-d">
                    When there is no measurable system beneath the effort, you cannot identify what is working, what is
                    failing, or why. You can only observe outcomes — and hope they improve.
                  </div>
                </div>
              </div>
              <div className="fip">
                <div className="fip-num">02</div>
                <div>
                  <div className="fip-t">Every execution failure has a structural cause</div>
                  <div className="fip-d">
                    Missed revenue targets, hiring failures, operational chaos — none of these are random. Each traces
                    back to a specific structural gap in workforce, operations, or growth execution.
                  </div>
                </div>
              </div>
              <div className="fip">
                <div className="fip-num">03</div>
                <div>
                  <div className="fip-t">Systems convert effort into consistent results</div>
                  <div className="fip-d">
                    A business with good systems and average talent outperforms a business with great talent and no
                    systems — consistently, predictably, and at scale.
                  </div>
                </div>
              </div>
            </div>
            <div className="fi-diagnostic-nudge">
              <div>
                <div className="fdn-text">Is your business running on effort or on systems?</div>
                <div className="fdn-sub">One diagnostic answers the question with data, not intuition.</div>
              </div>
              <a href="#diagnostic" className="fdn-btn">
                Get Diagnostic
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* ════ INSIGHTS GRID ════ */}
      <section className="section">
        <div className="sec-header-grid">
          <div>
            <div className="sec-eyebrow red" data-n="04 —">
              Insights Library
            </div>
            <h2 className="sec-h">
              Structured thinking
              <br />
              on the <em>problems that matter.</em>
            </h2>
          </div>
          <div>
            <p className="sec-lead">
              These are not motivational pieces. Each article identifies a specific execution failure, names the system
              responsible, and outlines what structural change is required.
            </p>
          </div>
        </div>
        <div className="insights-grid reveal">
          <div className="insight-card wide">
            <span className="ic-category wf">Workforce Execution</span>
            <h4 className="ic-title">
              Why MSMEs Fail at <em>Hiring Consistency</em>
            </h4>
            <p className="ic-preview">
              Inconsistent hiring is not a skill problem. It is a system problem. When your criteria change with each
              hire, you cannot build a team — you can only collect individuals. The result is a workforce with no common
              performance baseline, unpredictable output, and constant management overhead that prevents the business
              from scaling.
            </p>
            <a href="#diagnostic" className="ic-read">
              Read Insight <span>→</span>
            </a>
            <div className="ic-meta">
              <span>Workforce Execution</span> <span>·</span> <span>8 min read</span> <span>·</span>{" "}
              <span>ORIGENNT Intelligence</span>
            </div>
          </div>
          <div className="insight-card">
            <span className="ic-category op">Operational Systems</span>
            <h4 className="ic-title">
              Operations Don't Scale Without <em>Structure</em>
            </h4>
            <p className="ic-preview">
              Every SME has operational chaos at some scale. The businesses that survive it are not the ones that hired
              better people — they are the ones that built documented systems before the chaos became permanent.
            </p>
            <a href="#diagnostic" className="ic-read">
              Read Insight <span>→</span>
            </a>
            <div className="ic-meta">
              <span>Operational Systems</span>
              <span>·</span>
              <span>6 min read</span>
            </div>
          </div>
          <div className="insight-card">
            <span className="ic-category gr">Growth Execution</span>
            <h4 className="ic-title">
              Why Growth Feels Random in <em>SMEs</em>
            </h4>
            <p className="ic-preview">
              Revenue peaks and valleys in SMEs are not market-driven. They are system-driven. When you cannot trace a
              revenue result to a specific execution behavior, growth will always feel unpredictable — because it is.
            </p>
            <a href="#diagnostic" className="ic-read">
              Read Insight <span>→</span>
            </a>
            <div className="ic-meta">
              <span>Growth Execution</span>
              <span>·</span>
              <span>7 min read</span>
            </div>
          </div>
          <div className="insight-card">
            <span className="ic-category op">Operational Systems</span>
            <h4 className="ic-title">
              The Hidden Cost of <em>Unstructured Execution</em>
            </h4>
            <p className="ic-preview">
              {
                "The most expensive cost in your business is probably invisible on your P&L. Unstructured execution — repeated mistakes, unclear delegation, informal processes — drains resources in ways that never appear as a line item but compound into existential risk."
              }
            </p>
            <a href="#diagnostic" className="ic-read">
              Read Insight <span>→</span>
            </a>
            <div className="ic-meta">
              <span>Operational Systems</span>
              <span>·</span>
              <span>5 min read</span>
            </div>
          </div>
          <div className="insight-card">
            <span className="ic-category wf">Workforce Execution</span>
            <h4 className="ic-title">
              When Attrition Is a <em>System Problem</em>
            </h4>
            <p className="ic-preview">
              High attrition is almost never about compensation. It is about the experience of working in a system that
              doesn't function. People leave when the system around them prevents them from doing good work.
            </p>
            <a href="#diagnostic" className="ic-read">
              Read Insight <span>→</span>
            </a>
            <div className="ic-meta">
              <span>Workforce Execution</span>
              <span>·</span>
              <span>6 min read</span>
            </div>
          </div>
          <div className="insight-card">
            <span className="ic-category gr">Growth Execution</span>
            <h4 className="ic-title">
              The Revenue Band Problem in <em>MSMEs</em>
            </h4>
            <p className="ic-preview">
              Most MSMEs stall at the same revenue figure, year after year. This stall is not a market limitation. It is
              the point at which the current execution system hits its structural ceiling — and refuses to move without
              redesign.
            </p>
            <a href="#diagnostic" className="ic-read">
              Read Insight <span>→</span>
            </a>
            <div className="ic-meta">
              <span>Growth Execution</span>
              <span>·</span>
              <span>9 min read</span>
            </div>
          </div>
        </div>
      </section>
      {/* ════ FRAMEWORK SECTION ════ */}
      <section className="section warm">
        <div className="sec-header-grid">
          <div>
            <div className="sec-eyebrow red" data-n="05 —">
              Execution Framework
            </div>
            <h2 className="sec-h">
              The three layers
              <br />
              of every business
              <br />
              <em>failure.</em>
            </h2>
          </div>
          <div>
            <p className="sec-lead">
              Business failures are almost never single-cause events. They are cascade failures — one system weakens,
              creates pressure on the next, until the entire execution structure collapses. Understanding the layers
              prevents the cascade.
            </p>
          </div>
        </div>
        <div className="framework-grid reveal">
          <div className="fw-left">
            <div
              style={{
                fontFamily: "'DM Mono',monospace",
                fontSize: "9.5px",
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color: "var(--text3)",
                marginBottom: "16px",
              }}
            >
              The Three-Layer Model
            </div>
            <div className="fw-layers">
              <div className="fw-layer">
                <div className="fwl-n">P1</div>
                <div>
                  <div className="fwl-title">People — Workforce Layer</div>
                  <div className="fwl-sub">Hiring, onboarding, team structure, retention, accountability systems</div>
                  <div className="fwl-bar"></div>
                </div>
              </div>
              <div className="fw-layer">
                <div className="fwl-n">P2</div>
                <div>
                  <div className="fwl-title">Process — Operational Layer</div>
                  <div className="fwl-sub">Workflows, SOPs, delegation, quality, operational infrastructure</div>
                  <div className="fwl-bar"></div>
                </div>
              </div>
              <div className="fw-layer">
                <div className="fwl-n">P3</div>
                <div>
                  <div className="fwl-title">Performance — Growth Layer</div>
                  <div className="fwl-sub">Revenue systems, measurement, scaling mechanisms, strategic execution</div>
                  <div className="fwl-bar"></div>
                </div>
              </div>
            </div>
            <div className="fw-failure-model" style={{ marginTop: "32px" }}>
              <div className="ffm-label">When One Layer Fails →</div>
              <div className="ffm-chain">
                <div className="ffm-block broken">People Fails</div>
                <div className="ffm-arrow">→</div>
                <div className="ffm-block">Process Strains</div>
                <div className="ffm-arrow">→</div>
                <div className="ffm-block">Growth Stops</div>
              </div>
              <div style={{ marginTop: "8px" }}>
                <div className="ffm-chain">
                  <div className="ffm-block">Hiring Works</div>
                  <div className="ffm-arrow">→</div>
                  <div className="ffm-block broken">Ops Fails</div>
                  <div className="ffm-arrow">→</div>
                  <div className="ffm-block">Growth Capped</div>
                </div>
              </div>
            </div>
          </div>
          <div className="fw-right">
            <div className="fw-right-body">
              <p>
                The three-layer execution model is not a management consulting abstraction. It is a diagnostic tool
                built from observed patterns in MSME and SME businesses across hiring, operations, and growth contexts.
              </p>
              <div className="fw-insight-pull">
                "If one layer fails, execution fails. The failure may appear in a different layer — but it originates in
                the one that broke first."
              </div>
              <p>
                Most business interventions target symptoms, not systems. A company hires a sales trainer because
                revenue is flat — without examining whether the operational system can actually support the sales volume
                the trainer generates. A company redesigns its hiring process — without examining whether the
                operational workflows exist to onboard and deploy those hires effectively.
              </p>
              <p>
                <strong>ORIGENNT's framework treats all three layers as interdependent systems.</strong> Intervention at
                one layer without diagnosing the others is, at best, temporary. At worst, it accelerates failure in the
                layer that was already under pressure.
              </p>
            </div>
            <div className="fw-breakdown-grid">
              <div className="fwbg">
                <div className="fwbg-n">
                  82
                  <sup>%</sup>
                </div>
                <div className="fwbg-l">MSMEs with at least one broken execution layer</div>
              </div>
              <div className="fwbg">
                <div className="fwbg-n">
                  3.4
                  <sup>×</sup>
                </div>
                <div className="fwbg-l">Faster growth in businesses with structured execution</div>
              </div>
              <div className="fwbg">
                <div className="fwbg-n">
                  67
                  <sup>%</sup>
                </div>
                <div className="fwbg-l">Of failures originate in workforce layer first</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ════ EXECUTION DIAGNOSTIC ════ */}
      <section className="section black" id="diagnostic">
        <div className="diag-wrap">
          <div className="diag-left">
            <div className="diag-tag">Single Service Offer</div>
            <h2 className="diag-h">
              Execution
              <br />
              <em>Diagnostic.</em>
            </h2>
            <p className="diag-lead">
              One structured analysis across all three execution layers of your business. We do not offer general
              business advice. We identify the specific structural gaps that are preventing your business from
              performing as it should — and we show you where they are, in a single report.
            </p>
            <div className="diag-deliverables">
              <div className="dd">
                <div className="dd-num">01</div>
                <div>
                  <div className="dd-t">Workforce Efficiency Review</div>
                  <div className="dd-d">
                    Analysis of your hiring process, criteria consistency, onboarding structure, and team accountability
                    systems. Identifies where your workforce system is creating drag instead of momentum.
                  </div>
                </div>
              </div>
              <div className="dd">
                <div className="dd-num">02</div>
                <div>
                  <div className="dd-t">Operational Structure Analysis</div>
                  <div className="dd-d">
                    Examination of your process documentation, delegation infrastructure, operational workflows, and
                    system dependencies. Shows where your operations are creating systemic inefficiency.
                  </div>
                </div>
              </div>
              <div className="dd">
                <div className="dd-num">03</div>
                <div>
                  <div className="dd-t">Growth Execution Mapping</div>
                  <div className="dd-d">
                    Review of your revenue systems, growth measurement practices, and scaling mechanisms. Identifies why
                    growth feels inconsistent or has stalled at a specific performance ceiling.
                  </div>
                </div>
              </div>
              <div className="dd">
                <div className="dd-num">04</div>
                <div>
                  <div className="dd-t">Bottleneck Identification Report</div>
                  <div className="dd-d">
                    A structured report naming the specific execution gaps across all three layers, their
                    interdependencies, and a sequenced recommendation for which to address first and why.
                  </div>
                </div>
              </div>
            </div>
            <div className="diag-stats">
              <div className="ds">
                <div className="ds-n">
                  3<sup>L</sup>
                </div>
                <div className="ds-l">Execution Layers Audited</div>
              </div>
              <div className="ds">
                <div className="ds-n">1</div>
                <div className="ds-l">Structured Report</div>
              </div>
              <div className="ds">
                <div className="ds-n">
                  7<sup>d</sup>
                </div>
                <div className="ds-l">Typical Turnaround</div>
              </div>
            </div>
          </div>
          <div className="diag-right">
            <div className="diag-outcome-label">What You Receive</div>
            <div className="diag-outcome-statement">
              {" "}
              A structured report showing exactly where your execution is broken — and a sequenced plan for{" "}
              <em>how to fix it.</em>
            </div>
            <div
              style={{
                fontSize: "13.5px",
                fontWeight: "300",
                color: "rgba(255,255,255,.45)",
                lineHeight: "1.85",
                marginBottom: "36px",
              }}
            >
              <p style={{ marginBottom: "14px" }}>
                The Execution Diagnostic is not a general business review. It is a targeted structural analysis designed
                to answer one question:{" "}
                <strong style={{ color: "rgba(255,255,255,.8)", fontWeight: "600" }}>
                  where, exactly, is your execution system failing?
                </strong>
              </p>
              <p>
                The output is a prioritized action framework — not generic recommendations, but specific structural
                changes mapped to your business's current execution state. You will know which layer to fix first, why
                it matters, and what the fix looks like in practice.
              </p>
            </div>
            <div className="diag-cta-block">
              <a
                href="https://wa.me/919861168291?text=Hi%20ORIGENNT%2C%20I%20want%20to%20request%20the%20Execution%20Diagnostic%20for%20my%20business.%20My%20name%20is%20_%20and%20my%20business%20is%20_."
                target="_blank"
                className="diag-cta-wa"
              >
                <span>💬</span> <span>Request Diagnostic via WhatsApp</span>
              </a>{" "}
              <a
                href="mailto:origennt@gmail.com?subject=Execution Diagnostic Request&body=Hi ORIGENNT,%0A%0AI'd like to request an Execution Diagnostic for my business.%0A%0ABusiness Name:%0AIndustry:%0ATeam Size:%0ACore Challenge:%0A%0AThank you."
                className="diag-cta-main"
              >
                <span>Request Execution Diagnostic</span> <span>→</span>
              </a>{" "}
              <a
                // Left blank on purpose (decision D9): the old page had a placeholder Google Form URL.
                // Fill site.diagnosticFormUrl in lib/site.ts (or point it at a DB-backed form later).
                href={site.diagnosticFormUrl || undefined}
                target={site.diagnosticFormUrl ? "_blank" : undefined}
                className="diag-cta-main"
                style={{ background: "rgba(255,255,255,.07)", color: "rgba(255,255,255,.7)" }}
              >
                <span>Apply via Google Form</span> <span style={{ opacity: ".5" }}>→</span>
              </a>
            </div>
            <div className="diag-note">
              {" "}
              The Execution Diagnostic is a paid professional service. Initial consultation to scope the engagement is
              at no charge. ORIGENNT works with MSMEs and SMEs across manufacturing, services, consulting, retail, and
              logistics sectors. Minimum team size: 5 employees.{" "}
            </div>
          </div>
        </div>
      </section>
      {/* ════ WHY THIS PAGE EXISTS ════ */}
      <section className="section">
        <div className="sec-header-grid">
          <div>
            <div className="sec-eyebrow" data-n="06 —">
              Why This Page Exists
            </div>
            <h2 className="sec-h">
              Structured thinking
              <br />
              is the <em>product.</em>
            </h2>
          </div>
          <div>
            <p className="sec-lead">
              ORIGENNT Insights is not a content marketing exercise. It is built for one specific purpose: to help MSME
              and SME owners understand that their problems have structural causes — and structural solutions.
            </p>
          </div>
        </div>
        <div className="why-grid reveal">
          <div className="why-col">
            <div className="wc-label">Purpose · 01</div>
            <div className="wc-h">Replace opinion with analysis</div>
            <div className="wc-body">
              The business advice industry is dominated by general principles dressed up as insights. ORIGENNT publishes
              structured analysis — specific, systemic, and rooted in observed execution patterns across real
              businesses. Every article either identifies a gap, names its system, or explains the structural
              intervention required.
            </div>
          </div>
          <div className="why-col">
            <div className="wc-label">Purpose · 02</div>
            <div className="wc-h">Build your own diagnostic capacity</div>
            <div className="wc-body">
              A business leader who reads ORIGENNT Insights regularly should, over time, develop the ability to identify
              execution failures in their own business before they become crises. The goal is not dependency on our
              diagnostic — it is the development of structured thinking as an operational muscle.
            </div>
          </div>
          <div className="why-col">
            <div className="wc-label">Purpose · 03</div>
            <div className="wc-h">Create the conditions for intervention</div>
            <div className="wc-body">
              The Execution Diagnostic is a professional service that works best when the business owner already
              understands the three-layer execution model. These insights prepare you for that conversation — so that
              when we diagnose your business, we are speaking the same structural language.
            </div>
          </div>
        </div>
      </section>
      {/* ════ FINAL CTA ════ */}
      <section className="final-cta">
        <div className="final-overline">The Single Conversion Point</div>
        <h2 className="final-h">
          Understand your
          <br />
          execution <em>structure.</em>
        </h2>
        <p className="final-sub">
          One structured analysis. Three execution layers. A report that tells you exactly where your business is broken
          and what to fix first.
        </p>
        <div className="final-acts">
          <a
            href="https://wa.me/919861168291?text=Hi%20ORIGENNT%2C%20I%20want%20to%20request%20the%20Execution%20Diagnostic."
            target="_blank"
            className="btn-p"
          >
            Request Diagnostic
          </a>{" "}
          <a href="mailto:origennt@gmail.com?subject=Execution Diagnostic Enquiry" className="btn-s">
            Send an Enquiry
          </a>
        </div>
        <div className="final-mono">ORIGENNT · Execution Systems · Bhubaneswar, Odisha · +91 98611 68291</div>
      </section>
      {/* ════ FOOTER ════ */}
      <footer>
        <div className="ft-left">
          <div className="ft-brand">
            ORIGENNT
            <span>.</span>
          </div>
          <div className="ft-usp">
            ORIGENNT builds execution systems for MSMEs and SMEs that transform business operations into structured,
            measurable, and scalable systems across workforce, operations, and growth.
          </div>
        </div>
        <div className="ft-links">
          <a href="/" className="ft-l">
            Home
          </a>{" "}
          <Link href="/talent-acquisition" className="ft-l">
            Talent Acquisition
          </Link>{" "}
          <Link href="/payroll-compliance" className="ft-l">
            {"Payroll & Compliance"}
          </Link>{" "}
          <Link href="/affiliate" className="ft-l">
            Affiliate Program
          </Link>{" "}
          <Link href="/campus-ambassador" className="ft-l">
            Campus Ambassador
          </Link>{" "}
          <Link href="/internship" className="ft-l">
            Internship Programs
          </Link>
        </div>
        <div className="ft-copy">© 2025 ORIGENNT Private Limited · Companies Act 2013 · Odisha</div>
      </footer>

      <InsightsEffects />
    </>
  );
}
