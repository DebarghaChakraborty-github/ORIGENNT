"use client";

import { useRef, useState } from "react";
import { openRzp } from "./rzp-events";

/* The old page's "Business Structure Advisor" (selectOpt / goNext / goBack / computeResult / resetAdvisor). */

type Rec = {
  name: string;
  badge: string;
  why: string;
  pros: string[];
  cons: string[];
  price: number;
  period: string;
  also: string[];
  fee: number;
};

const RECS: Record<string, Rec> = {
  pvtlimited: {
    name: "Private Limited Company",
    badge: "BEST FIT FOR YOU",
    why: "Based on your answers, Private Limited is the right structure. You get a separate legal entity, limited personal liability, the ability to raise investment, issue shares, and attract serious clients and corporate contracts.",
    pros: [
      "Complete limited liability — personal assets protected",
      "Can raise VC, angel, and institutional funding",
      "Issue shares and ESOP to employees",
      "Maximum credibility with banks, clients, and partners",
      "Easily scalable to thousands of shareholders",
    ],
    cons: [
      "Requires minimum 2 directors and 2 shareholders",
      "Mandatory annual statutory audit",
      "Higher compliance burden than LLP or Proprietorship",
    ],
    price: 9999,
    period: "ORIGENNT professional fee · Govt fees at cost",
    also: ["LLP", "OPC"],
    fee: 9999,
  },
  llp: {
    name: "Limited Liability Partnership",
    badge: "RECOMMENDED FOR YOU",
    why: "LLP gives you the limited liability protection of a company with the operational flexibility and lower compliance burden of a partnership. Perfect for professional services with 2+ partners.",
    pros: [
      "Limited liability — personal assets protected",
      "No mandatory audit below ₹40L turnover",
      "Flexible profit-sharing between partners",
      "Lower compliance vs Pvt Ltd",
    ],
    cons: ["Cannot raise equity / VC investment", "No shares or ESOPs", "Partners must be individuals (not companies)"],
    price: 8999,
    period: "ORIGENNT professional fee · Govt fees at cost",
    also: ["Private Limited", "Partnership Firm"],
    fee: 8999,
  },
  opc: {
    name: "One Person Company (OPC)",
    badge: "PERFECT FOR SOLO FOUNDERS",
    why: "You're going alone and want corporate credibility with limited liability. OPC is exactly designed for this — all the benefits of Pvt Ltd, one director, one shareholder. Upgrade to Pvt Ltd later when you're ready.",
    pros: [
      "Limited liability — no personal risk",
      "Complete corporate credibility — CIN, PAN, bank",
      "Can convert to Pvt Ltd when ready to grow",
      "No co-founder required",
    ],
    cons: [
      "Cannot raise equity investment",
      "Nominee director required",
      "Revenue cap before mandatory conversion to Pvt Ltd",
    ],
    price: 7999,
    period: "ORIGENNT professional fee · Govt fees at cost",
    also: ["Private Limited", "Proprietorship"],
    fee: 7999,
  },
  proprietorship: {
    name: "Sole Proprietorship",
    badge: "FASTEST WAY TO START",
    why: "For your stage and scale, Proprietorship is the right call. Fastest setup, lowest cost, minimum compliance. You can upgrade to OPC or Pvt Ltd when the business grows and you need more structure.",
    pros: [
      "Fastest setup — 2–7 days",
      "Lowest cost — no MCA filings",
      "No separate tax return — personal ITR only",
      "Complete operational flexibility",
    ],
    cons: ["Unlimited personal liability", "Cannot raise investment", "Less credibility with large corporate clients"],
    price: 4999,
    period: "ORIGENNT professional fee · Govt fees at cost",
    also: ["OPC", "Partnership Firm"],
    fee: 4999,
  },
  partnership: {
    name: "Partnership Firm",
    badge: "STRAIGHTFORWARD FOR PARTNERS",
    why: "Two or more founders, low compliance preference, no immediate investment plans — Partnership Firm is a clean, simple structure. You can convert to LLP or Pvt Ltd when the business grows.",
    pros: [
      "Simple to form — just a Partnership Deed needed",
      "No minimum capital requirement",
      "Flexible profit-sharing",
      "Low compliance burden",
    ],
    cons: [
      "Unlimited personal liability for all partners",
      "Cannot raise equity investment",
      "Dissolution issues if a partner exits",
    ],
    price: 5999,
    period: "ORIGENNT professional fee · Govt fees at cost",
    also: ["LLP", "Private Limited"],
    fee: 5999,
  },
  sec8: {
    name: "Section 8 Company",
    badge: "RECOMMENDED FOR YOUR MISSION",
    why: "Your social enterprise goals and non-profit activity align perfectly with Section 8 Company — the most credible non-profit structure in India, eligible for 80G, 12A, and CSR funding.",
    pros: [
      "No dividend distribution — all surplus goes to mission",
      "Eligible for 80G and 12A income tax exemptions",
      "CSR funding eligible — companies can donate to you",
      "Most credible NGO structure under MCA",
    ],
    cons: [
      "Cannot distribute profits to members",
      "Higher setup complexity and cost",
      "Mandatory annual compliance filings",
    ],
    price: 12999,
    period: "ORIGENNT professional fee · Govt fees at cost",
    also: ["OPC", "Private Limited"],
    fee: 12999,
  },
};

const SCORE_MAP: Record<string, Record<string, string>> = {
  pvtlimited: { Liability: "Limited", Investment: "High", Compliance: "High", Speed: "Moderate" },
  llp: { Liability: "Limited", Investment: "Low", Compliance: "Low", Speed: "Moderate" },
  opc: { Liability: "Limited", Investment: "None", Compliance: "Medium", Speed: "Moderate" },
  proprietorship: { Liability: "Unlimited", Investment: "None", Compliance: "Minimal", Speed: "Fast" },
  partnership: { Liability: "Unlimited", Investment: "None", Compliance: "Low", Speed: "Fast" },
  sec8: { Liability: "Limited", Investment: "CSR/Grant", Compliance: "High", Speed: "Slow" },
};

const ALSO_PRICES: Record<string, number> = {
  "Private Limited": 9999,
  LLP: 8999,
  OPC: 7999,
  Proprietorship: 4999,
  "Partnership Firm": 5999,
  "Section 8": 12999,
  "Nidhi Company": 14999,
  "Producer Company": 13999,
};

const ALSO_DESC = "ORIGENNT will collect your documents and begin the registration process within 24 hours of payment.";

type Answers = { q1: string | null; q2: string | null; q3: string | null; q4: string | null; q5: string | null };
type QId = keyof Answers;
type Prog = { done: boolean; active: boolean };

const EMPTY_ANSWERS: Answers = { q1: null, q2: null, q3: null, q4: null, q5: null };
const INITIAL_PROG: Prog[] = [
  { done: false, active: true },
  { done: false, active: false },
  { done: false, active: false },
  { done: false, active: false },
  { done: false, active: false },
];

function recommend({ q1, q2, q3, q4, q5 }: Answers): string {
  let recKey = "proprietorship";
  if (q2 === "social") {
    recKey = "sec8";
  } else if (q3 === "yes" || q2 === "startup") {
    recKey = "pvtlimited";
  } else if (q1 === "solo" && q4 === "limited" && q5 !== "micro") {
    recKey = "opc";
  } else if (q1 === "solo" && (q5 === "micro" || q4 === "full")) {
    recKey = "proprietorship";
  } else if ((q1 === "duo" || q1 === "multi") && q4 === "limited" && q3 !== "no") {
    recKey = "pvtlimited";
  } else if ((q1 === "duo" || q1 === "multi") && q2 === "service" && q4 === "limited") {
    recKey = "llp";
  } else if ((q1 === "duo" || q1 === "multi") && q4 === "full") {
    recKey = "partnership";
  } else if (q1 === "duo" && q2 === "product" && q5 === "medium") {
    recKey = "pvtlimited";
  } else if (q3 === "maybe" && q1 !== "solo") {
    recKey = "pvtlimited";
  } else if (q1 === "solo" && q4 === "limited") {
    recKey = "opc";
  }
  return recKey;
}

type Opt = { val: string; icon: string; label: string; desc: string };
const QUESTIONS: { id: QId; num: string; text: string; sub: string; opts: Opt[] }[] = [
  {
    id: "q1",
    num: "Question 01 of 05",
    text: "Who's starting this business?",
    sub: "This determines whether single-owner, two-partner, or multi-director structures apply.",
    opts: [
      { val: "solo", icon: "👤", label: "Just me — solo founder", desc: "I'm starting and running this alone" },
      { val: "duo", icon: "👥", label: "Me and one partner", desc: "Two people building this together" },
      { val: "multi", icon: "👨‍👩‍👦", label: "Three or more people", desc: "A founding team or group of partners" },
    ],
  },
  {
    id: "q2",
    num: "Question 02 of 05",
    text: "What type of business is this?",
    sub: "Some structures are better suited for services, others for products, and some unlock investment.",
    opts: [
      {
        val: "service",
        icon: "🛠️",
        label: "Service business or consultancy",
        desc: "HR, IT, legal, marketing, coaching, etc.",
      },
      {
        val: "product",
        icon: "📦",
        label: "Product / manufacturing / trade",
        desc: "Selling physical goods, retail, or manufacturing",
      },
      {
        val: "startup",
        icon: "🚀",
        label: "Tech startup or scalable venture",
        desc: "Plans to raise investment, hire a team, scale fast",
      },
      {
        val: "social",
        icon: "🌱",
        label: "Social enterprise or non-profit activity",
        desc: "Community work, CSR, not-for-profit mission",
      },
    ],
  },
  {
    id: "q3",
    num: "Question 03 of 05",
    text: "Do you plan to raise external funding?",
    sub: "Investors require specific entity types that allow equity dilution and formal shareholding.",
    opts: [
      { val: "no", icon: "🏡", label: "No — self-funded, bootstrapped", desc: "Running on my own money and revenue" },
      { val: "maybe", icon: "🤔", label: "Maybe later — not immediately", desc: "Might seek investors in 1–2 years" },
      {
        val: "yes",
        icon: "💰",
        label: "Yes — actively seeking VC / angel",
        desc: "Investment is part of the plan from day one",
      },
    ],
  },
  {
    id: "q4",
    num: "Question 04 of 05",
    text: "How much personal liability are you comfortable with?",
    sub: "This determines how exposed your personal assets are if the business faces debt or legal action.",
    opts: [
      {
        val: "full",
        icon: "⚡",
        label: "Full liability is fine — I'm keeping it simple",
        desc: "I'm okay being personally responsible for business debts",
      },
      {
        val: "limited",
        icon: "🛡️",
        label: "I want limited liability protection",
        desc: "My personal assets should be protected from business risk",
      },
    ],
  },
  {
    id: "q5",
    num: "Question 05 of 05",
    text: "What's your expected first-year revenue?",
    sub: "Revenue scale affects GST applicability, compliance burden, and the right entity for tax efficiency.",
    opts: [
      {
        val: "micro",
        icon: "🌱",
        label: "Under ₹20 Lakhs — just starting",
        desc: "Small, testing the idea, minimal revenue initially",
      },
      { val: "small", icon: "📈", label: "₹20L – ₹1 Crore — growing", desc: "Steady growth, few clients, scaling up" },
      {
        val: "medium",
        icon: "🏢",
        label: "₹1 Crore+ — serious scale",
        desc: "Multiple clients, team, significant revenue expected",
      },
    ],
  },
];

export default function BrAdvisor() {
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [current, setCurrent] = useState(1);
  const [prog, setProg] = useState<Prog[]>(INITIAL_PROG);
  const [recKey, setRecKey] = useState<string | null>(null);
  // old: window._advRec (kept after "Start Over", as before)
  const advRec = useRef<{ name: string; fee: number; badge?: string } | null>(null);

  function selectOpt(qid: QId, val: string, andCompute: boolean) {
    const next = { ...answers, [qid]: val };
    setAnswers(next);
    if (andCompute) computeResult(next);
  }

  function goNext(fromStep: number) {
    if (fromStep + 1 > 5) return;
    setCurrent(fromStep + 1);
    // Update progress
    setProg((p) =>
      p.map((st, idx) => {
        const i = idx + 1;
        if (i < fromStep + 1) return { ...st, done: true };
        if (i === fromStep + 1) return { done: false, active: true };
        return { done: false, active: false };
      }),
    );
  }

  function goBack(fromStep: number) {
    if (fromStep - 1 < 1) return;
    setCurrent(fromStep - 1);
    setProg((p) =>
      p.map((st, idx) => {
        const i = idx + 1;
        if (i === fromStep) return { done: false, active: false };
        if (i === fromStep - 1) return { done: false, active: true };
        return st;
      }),
    );
  }

  function computeResult(a: Answers) {
    const key = recommend(a);
    const rec = RECS[key];
    if (!rec) return;
    setRecKey(key);
    // Store for CTA
    advRec.current = { name: rec.name + "  Registration", fee: rec.fee, badge: rec.badge };
    // Mark all progress done
    setProg((p) => p.map((st) => ({ ...st, done: true })));
    // Scroll result into view on mobile
    setTimeout(() => {
      const el = document.getElementById("advResult");
      if (el && window.innerWidth < 1200) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 200);
  }

  function openRzpFromAdvisor() {
    const rec = advRec.current || { name: "Private Limited Company Registration", fee: 9999 };
    openRzp(
      rec.name,
      rec.fee,
      "ORIGENNT will collect your documents and begin the registration process within 24 hours of payment.",
    );
  }

  function openRzpAlso(name: string) {
    const fee = ALSO_PRICES[name] || 9999;
    openRzp(name + " Registration", fee, ALSO_DESC);
  }

  function resetAdvisor() {
    setAnswers(EMPTY_ANSWERS);
    setCurrent(1);
    setProg(INITIAL_PROG);
    setRecKey(null);
  }

  const rec = recKey ? RECS[recKey] : null;
  const sc = recKey ? SCORE_MAP[recKey] || {} : {};

  return (
    <div className="advisor-box">
      <div className="advisor-topbar">
        <div className="adv-topbar-title">Business Structure Advisor</div>
        <div className="adv-topbar-tag">FREE CONSULT</div>
        <div className="adv-topbar-live">
          <div className="adv-live-dot"></div>
          Live · Instant Results
        </div>
      </div>
      <div className="advisor-inner">
        {/* QUESTIONS PANEL */}
        <div className="advisor-questions">
          <div className="adv-progress">
            {prog.map((st, i) => (
              <div
                key={i}
                className={`adv-prog-step${st.done ? " done" : ""}${st.active ? " active" : ""}`}
                id={`prog-${i + 1}`}
              ></div>
            ))}
          </div>
          {QUESTIONS.map((q, qi) => {
            const n = qi + 1;
            return (
              <div key={q.id} className={`adv-question${current === n ? " active" : ""}`} id={q.id}>
                <div className="adv-q-num">{q.num}</div>
                <div className="adv-q-text">{q.text}</div>
                <div className="adv-q-sub">{q.sub}</div>
                <div className="adv-options">
                  {q.opts.map((o) => (
                    <button
                      key={o.val}
                      className={`adv-opt${answers[q.id] === o.val ? " selected" : ""}`}
                      onClick={() => selectOpt(q.id, o.val, q.id === "q5")}
                    >
                      <div className="adv-opt-icon">{o.icon}</div>
                      <div>
                        <div className="adv-opt-label">{o.label}</div>
                        <div className="adv-opt-desc">{o.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="adv-nav">
                  {n > 1 ? (
                    <button className="adv-back" onClick={() => goBack(n)}>
                      ← Back
                    </button>
                  ) : null}
                  {n < 5 ? (
                    <button
                      className="adv-next"
                      id={`next-${q.id}`}
                      disabled={answers[q.id] === null}
                      onClick={() => goNext(n)}
                    >
                      Next Question →
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
        {/* RESULT PANEL */}
        <div className="advisor-result">
          <div className="adv-result-placeholder" id="advPlaceholder" style={{ display: rec ? "none" : "" }}>
            <div className="adv-rp-icon">🧭</div>
            <div className="adv-rp-text">
              Answer the questions on the left. Your personalised recommendation will appear here — instantly.
            </div>
          </div>
          <div className={`adv-result-inner${rec ? " show" : ""}`} id="advResult">
            <div className="adv-rec-badge" id="advBadge">
              {rec ? rec.badge : "RECOMMENDED"}
            </div>
            <div className="adv-rec-title" id="advTitle">
              {rec ? rec.name : "—"}
            </div>
            <div className="adv-rec-why" id="advWhy">
              {rec ? rec.why : "—"}
            </div>
            <div className="adv-rec-score" id="advScore">
              {Object.entries(sc).map(([l, v]) => (
                <div className="adv-score-cell" key={l}>
                  <div className="adv-score-n">{v}</div>
                  <div className="adv-score-l">{l}</div>
                </div>
              ))}
            </div>
            <div
              style={{
                fontSize: "9.5px",
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.3)",
                marginBottom: "8px",
                fontWeight: 500,
              }}
            >
              Key advantages for you
            </div>
            <div className="adv-rec-pros" id="advPros">
              {rec
                ? rec.pros.map((p, i) => (
                    <div className="adv-pro" key={i}>
                      {p}
                    </div>
                  ))
                : null}
            </div>
            <div
              style={{
                fontSize: "9.5px",
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.3)",
                marginBottom: "8px",
                fontWeight: 500,
              }}
            >
              Things to keep in mind
            </div>
            <div className="adv-rec-cons" id="advCons">
              {rec
                ? rec.cons.map((c, i) => (
                    <div className="adv-con" key={i}>
                      {c}
                    </div>
                  ))
                : null}
            </div>
            <div className="adv-rec-price" id="advPrice">
              {rec ? (
                <>
                  <sup>₹</sup>
                  {rec.price.toLocaleString("en-IN")}
                </>
              ) : (
                "—"
              )}
            </div>
            <div className="adv-rec-period" id="advPeriod">
              {rec ? rec.period : "ORIGENNT professional fee"}
            </div>
            <button className="adv-cta" id="advCTA" onClick={openRzpFromAdvisor}>
              Proceed with This Registration →
            </button>
            <button className="adv-reset" onClick={resetAdvisor}>
              Start Over
            </button>
            <div className="adv-also" id="advAlso">
              <div className="adv-also-title">You might also consider</div>
              <div className="adv-also-chips" id="advAlsoChips">
                {rec
                  ? rec.also.map((a) => (
                      <button className="adv-also-chip" key={a} onClick={() => openRzpAlso(a)}>
                        {a}
                      </button>
                    ))
                  : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
