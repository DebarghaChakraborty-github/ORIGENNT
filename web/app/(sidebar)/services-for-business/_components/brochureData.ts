export type BrochureType = "workforce" | "operations" | "growth";

export const brochureData = {
  workforce: {
    tag: "Workforce Execution · Brochure",
    h: "Workforce Execution System",
    sub: "Structured hiring, onboarding, attrition management, and people analytics — delivered as a managed service.",
    stats: [
      { n: "67", s: "%", l: "Failures originate in workforce layer first" },
      { n: "24", s: "→9%", l: "Attrition reduction in BFSI case study" },
      { n: "28", s: "days", l: "Avg. time-to-fill post-engagement" },
    ],
    sections: [
      {
        title: "What ORIGENNT Delivers",
        items: [
          "Structured hiring criteria design — no more reactive, inconsistent hiring",
          "End-to-end talent acquisition (up to 5 roles/month)",
          "HR analytics — 60-day attrition early warning system",
          "30/60/90 day onboarding programme design and delivery",
          "Manager effectiveness scoring (quarterly)",
          "Campus and early-careers pipeline management",
          "Executive and leadership search (C-suite and VP)",
        ],
      },
      {
        title: "What Changes After 6 Months",
        items: [
          "Attrition rate drops from industry avg. 24% to under 10%",
          "Time-to-fill reduces by an average of 39 days",
          "Offer acceptance rate improves from 44% to 78%",
          "90-day hire retention improves from 61% to 89%",
          "Hiring cost per role reduces by 57% on average",
          "Management time on hiring drops by 74%",
        ],
      },
      {
        title: "Who This Is For",
        items: [
          "MSMEs and SMEs with 10–500 employees",
          "Businesses experiencing high attrition (above 15% annually)",
          "Founders spending more than 30% of time on people issues",
          "Companies hiring reactively without a structured system",
          "Businesses with no HR function or an under-resourced one",
        ],
      },
    ],
  },
  operations: {
    tag: "Operational Systems · Brochure",
    h: "Operational Systems Design",
    sub: "Payroll, compliance, SOP design, and operational infrastructure — built to run without manual management.",
    stats: [
      { n: "99", s: "%", l: "Payroll filing accuracy rate" },
      { n: "₹0", s: "", l: "Penalty risk on ORIGENNT-managed payroll" },
      { n: "82", s: "%", l: "Avg. SOP adoption rate post-engagement" },
    ],
    sections: [
      {
        title: "What ORIGENNT Delivers",
        items: [
          "Full payroll processing — EPF, ESI, TDS (Form 24Q), PT, LWF, Form 16",
          "Statutory compliance management across all applicable Acts",
          "Labour Code 2025 compliance audit and remediation",
          "SOP design for core business functions (hiring, onboarding, payroll, exit)",
          "HR policy architecture — written, reviewed, legally current",
          "Organisation structure design aligned to growth stage",
          "Full & Final settlement processing and compliance",
        ],
      },
      {
        title: "What Changes After 6 Months",
        items: [
          "Zero payroll filing errors (from avg. 4–6/month before engagement)",
          "94% of core processes documented (from avg. 12% before)",
          "Zero compliance penalties — all filings on time and correct",
          "HR admin time drops from 28 hrs/week to 6 hrs/week",
          "88% SOP adoption rate achieved within 90 days",
          "Delegation effectiveness improves from ad hoc to structured",
        ],
      },
      {
        title: "Who This Is For",
        items: [
          "Businesses processing payroll manually or with inconsistent tools",
          "Companies with statutory compliance exposure (EPF/ESI/TDS gaps)",
          "Organisations that have grown without documenting their processes",
          "Founders personally managing HR operations and compliance",
          "Multi-state employers needing unified payroll management",
        ],
      },
    ],
  },
  growth: {
    tag: "Growth Execution · Brochure",
    h: "Growth Execution Framework",
    sub: "Strategy, L&D, performance management, and compensation benchmarking — structured as execution systems, not aspirations.",
    stats: [
      { n: "2.8", s: "×", l: "Avg. revenue lift over 12-month engagement" },
      { n: "74", s: "%", l: "Reduction in execution vs. plan variance" },
      { n: "4.1", s: "×", l: "L&D ROI measured at Kirkpatrick Level 3" },
    ],
    sections: [
      {
        title: "What ORIGENNT Delivers",
        items: [
          "HR and business strategy advisory (monthly structured sessions)",
          "L&D programme design and delivery (ILT and blended)",
          "Leadership development and high-potential coaching",
          "Performance management system design — metrics, cadence, accountability",
          "Compensation benchmarking against Indian market data (quarterly)",
          "Workforce planning and people analytics for growth decisions",
          "Organisation transformation roadmap — culture, structure, capability",
        ],
      },
      {
        title: "What Changes After 6 Months",
        items: [
          "Revenue growth becomes measurable and consistent (not intuition-driven)",
          "Execution vs. plan variance drops from >40% to <12%",
          "Leadership pipeline identified and development structured",
          "Compensation gaps closed — retention of top performers improves",
          "Training ROI measured at behaviour-change level (not just attendance)",
          "Strategy reviews shift from annual to quarterly with execution tracking",
        ],
      },
      {
        title: "Who This Is For",
        items: [
          "Businesses stalling at the same revenue band for 2+ years",
          "Founders whose strategy is clear but execution is inconsistent",
          "Companies where leadership development has never been structured",
          "Organisations investing in training without measuring impact",
          "Businesses preparing for scale, acquisition, or investment readiness",
        ],
      },
    ],
  },
} as const;

export const brochurePrices = {
  workforce: "₹42,000/month",
  operations: "₹38,000/month",
  growth: "₹45,000/month",
} as const;
export const brochureAmounts = { workforce: 42000, operations: 38000, growth: 45000 } as const;
export const brochureNames = {
  workforce: "Workforce Execution System",
  operations: "Operational Systems Design",
  growth: "Growth Execution Framework",
} as const;
