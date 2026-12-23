// Data of the old #gci-intelligence-interactions script in gci.html, word for word.

export const dims: [string, string][] = [
  ["Strategic clarity", "Direction, priorities and market positioning"],
  ["Organisation", "Roles, governance and accountability"],
  ["Operational structure", "Processes, controls and delivery"],
  ["Workforce system", "Capacity, skills and performance"],
  ["Technology enablement", "Digital systems, data and automation"],
  ["Execution discipline", "Measurement, review and follow-through"],
];

export const scaleLabels = ["Not assessed", "Ad hoc", "Developing", "Defined", "Managed", "Optimised"];

export const gciChartColors = ["#c91425", "#242424", "#d86b78", "#8d8b88", "#c4a27a", "#6f9b88"];

export const recommendationBank: { title: string; actions: string[]; evidence: string }[] = [
  {
    title: "Strategic clarity",
    actions: [
      "Write a one-page strategy covering target customer, core problem, differentiated offer and 12-month outcomes.",
      "Translate the strategy into 3–5 measurable priorities with an owner, baseline, target and review date.",
      "Test positioning through customer interviews and lost-deal reviews before increasing spend.",
    ],
    evidence: "Strategy document, customer segments, win/loss notes, revenue mix and quarterly objectives.",
  },
  {
    title: "Organisation",
    actions: [
      "Create an organisation chart with one accountable owner for every critical outcome.",
      "Document decision rights, approval thresholds, role scorecards and escalation paths.",
      "Remove duplicate ownership and critical single-person dependencies.",
    ],
    evidence: "Organisation chart, role descriptions, approval matrix, meeting cadence and accountability records.",
  },
  {
    title: "Operational structure",
    actions: [
      "Map the workflows that most affect customer delivery, cash flow, quality and compliance.",
      "For each workflow define an owner, service-level target, checklist, exception path and control point.",
      "Track rework, cycle time, missed commitments and customer complaints; fix the highest-cost bottleneck first.",
    ],
    evidence: "SOPs, process maps, turnaround time, defect/rework rates, SLA attainment and audit findings.",
  },
  {
    title: "Workforce system",
    actions: [
      "Build a role-to-skill matrix and identify capacity gaps against the operating plan.",
      "Set measurable role outcomes and a regular performance review rhythm.",
      "Track hiring time, attrition, productivity and training effectiveness where relevant.",
    ],
    evidence: "Headcount by role, vacancies, skills matrix, onboarding, reviews and attrition.",
  },
  {
    title: "Technology enablement",
    actions: [
      "Inventory tools, spreadsheets, customer data and duplicate data entry across core workflows.",
      "Choose a source of truth for customer, finance and delivery data; define access and backup controls.",
      "Automate only stable, repeatable processes with a measurable baseline and accountable owner.",
    ],
    evidence: "Systems inventory, adoption, data completeness, manual hours, integration failures and access controls.",
  },
  {
    title: "Execution discipline",
    actions: [
      "Create a weekly operating dashboard with 5–10 leading and lagging indicators.",
      "Review target vs actual, blockers, owners and next actions weekly; close actions visibly.",
      "Separate activity metrics from outcomes and retire metrics that do not change decisions.",
    ],
    evidence: "KPI definitions, targets, actuals, review minutes, action closure and forecast accuracy.",
  },
];

export const dimensionNotes = [
  "Strategy may not yet guide trade-offs, customer focus and resource allocation.",
  "Accountability or decision rights may be unclear, slowing execution.",
  "Delivery may rely too heavily on individual effort instead of repeatable processes.",
  "Workforce capacity, role clarity or performance routines may not match priorities.",
  "Tools, data quality or automation may not adequately support decisions and delivery.",
  "Goals may exist without a reliable cadence for measuring progress and closing actions.",
];

/* ---------- DOM readers (the old script read the form fields at event time) ---------- */

const field = (id: string) => document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null;
const val = (id: string) => field(id)?.value ?? "";
const checked = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.checked ?? false;

export type Link = [label: string, url: string];

export function readVals(): number[] {
  return dims.map((_, i) => Number(val("gciDimension" + i) || 0));
}

export function scoreOf(vals: number[]): number | null {
  const rated = vals.filter((v) => v > 0);
  return rated.length ? Math.round((rated.reduce((a, b) => a + b, 0) / (rated.length * 5)) * 100) : null;
}

export function buildSearches(): Link[] {
  const company = val("gciCompany").trim(),
    industry = val("gciIndustry"),
    country = val("gciCountry"),
    scope = val("gciScope");
  if (!company || !industry) return [];
  const q = (s: string) => "https://www.google.com/search?q=" + encodeURIComponent(s);
  const urls: Link[] = [];
  if (checked("gciUsePublic")) {
    urls.push([
      "Company profile & public disclosures",
      q('"' + company + '" company official website annual report financials'),
    ]);
    urls.push([
      "Corporate registry / filings",
      q('"' + company + '" ' + country + " company registry corporate filings annual report"),
    ]);
    urls.push([
      "Leadership, products & credible news",
      q('"' + company + '" ' + industry + " leadership products news " + country),
    ]);
  }
  if (checked("gciUseBenchmarks")) {
    urls.push([
      "Industry benchmarks in home market",
      q(
        industry +
          " industry benchmark " +
          country +
          " productivity growth profitability SME report official statistics",
      ),
    ]);
    urls.push([
      "World Bank firm-level evidence",
      q("site:enterprisesurveys.org " + country + " " + industry + " firm performance innovation access to finance"),
    ]);
    urls.push([
      "International industry comparison",
      q(industry + " sector benchmarks international OECD World Bank productivity SME performance"),
    ]);
    if (scope === "Regional" || scope === "All")
      urls.push([
        "Regional / GCC peer context",
        q(industry + " GCC UAE Saudi Arabia industry outlook company performance benchmark"),
      ]);
    if (scope === "International" || scope === "All")
      urls.push([
        "International peer companies",
        q("leading " + industry + " companies international annual report benchmark financial performance"),
      ]);
    urls.push([
      "OECD SME & Entrepreneurship Data Lake",
      "https://www.oecd.org/en/data/dashboards/oecd-data-lake-on-smes-and-entrepreneurship.html",
    ]);
    urls.push(["World Bank Enterprise Surveys", "https://www.enterprisesurveys.org/en/enterprise-research"]);
    urls.push(["World Bank Business Ready — country context", "https://www.worldbank.org/en/businessready"]);
    urls.push(["World Development Indicators", "https://data.worldbank.org/"]);
    if ((country || "").toLowerCase().includes("india"))
      urls.push(["India Ministry of Corporate Affairs", "https://www.mca.gov.in/"]);
    if ((country || "").toLowerCase().includes("united states") || (country || "").toLowerCase().includes("usa"))
      urls.push(["US SEC EDGAR filings", "https://www.sec.gov/edgar/search/"]);
  }
  return urls;
}

/** Plain-text report for "Download diagnostic report" / "Copy report text" (old gciReportText). */
export function gciReportText(): string {
  const vals = dims.map((_, i) => Number(val("gciDimension" + i) || 0));
  const rated = vals.filter((v) => v > 0);
  const score = rated.length ? Math.round((rated.reduce((a, b) => a + b, 0) / (rated.length * 5)) * 100) : null;
  let out =
    "ORIGENNT GLOBAL CONSULTING INDEX — COMPANY DIAGNOSTIC\nGenerated: " +
    new Date().toLocaleDateString() +
    "\n\nCOMPANY PROFILE\nCompany: " +
    val("gciCompany") +
    "\nWebsite: " +
    (val("gciWebsite") || "Not supplied") +
    "\nIndustry: " +
    val("gciIndustry") +
    "\nHome market: " +
    val("gciCountry") +
    "\nCompany size: " +
    val("gciSize") +
    "\nComparison scope: " +
    val("gciScope") +
    "\nObjective: " +
    (val("gciObjective") || "Not supplied") +
    "\n\nSELF-ASSESSMENT\n";
  dims.forEach(
    (d, i) => (out += d[0] + ": " + (vals[i] ? vals[i] + "/5 — " + scaleLabels[vals[i]] : "Not assessed") + "\n"),
  );
  out +=
    "\nSelf-reported readiness: " +
    (score === null ? "Not calculated" : score + "/100 across " + rated.length + " rated dimensions") +
    "\nNot a ranking, percentile, audit, certification or externally verified score.\n\nPRIORITY ACTIONS\n";
  vals
    .map((v, i) => ({ v, i }))
    .filter((x) => x.v > 0)
    .sort((a, b) => a.v - b.v)
    .slice(0, 3)
    .forEach((x, n) => {
      out += "\n" + (n + 1) + ". " + recommendationBank[x.i].title + " (" + x.v + "/5)\n" + dimensionNotes[x.i] + "\n";
      recommendationBank[x.i].actions.forEach((a) => (out += "- " + a + "\n"));
      out += "Evidence to collect: " + recommendationBank[x.i].evidence + "\n";
    });
  out += "\nRESEARCH LINKS\n";
  buildSearches().forEach(([label, url]) => (out += "- " + label + ": " + url + "\n"));
  out +=
    "\nBENCHMARKING RULES\nCompare like-for-like sector, company size, geography, period and metric definition. Record source, publication date, unit, sample size and limitations. Distinguish company-specific evidence from country-level context. If comparable evidence is unavailable, state that it is unavailable; do not fabricate peer medians or ranks.\n\nGenerated locally. No API key or paid AI service used.\n";
  return out;
}

/** Values for the report header (old updateReportHeader), read when the report is generated. */
export function readHeader(score: number | null, vals: number[]) {
  const company = val("gciCompany").trim() || "Company name not entered",
    industry = val("gciIndustry") || "Industry not selected",
    market = val("gciCountry") || "Market not selected",
    size = val("gciSize") || "Size not specified";
  const date = new Date().toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  return {
    date: "GENERATED " + date.toUpperCase(),
    company,
    context: industry + " · " + market + " · " + size,
    score,
    rated: vals.filter((v) => Number(v) > 0).length,
    research: buildSearches().length,
  };
}

export function readProfileSummary() {
  return {
    company: val("gciCompany").trim(),
    industry: val("gciIndustry"),
    country: val("gciCountry"),
    size: val("gciSize"),
    scope: val("gciScope"),
  };
}
