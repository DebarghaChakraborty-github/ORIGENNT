"use client";

import Captcha, { readCaptcha, resetCaptcha } from "@/components/forms/Captcha";
import { saveSubmission } from "@/lib/forms/save";

import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import { createPortal } from "react-dom";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";

/*
 * Client side of the old growth-leak-audit.html: the 4-step intake form (validation, company autocomplete),
 * report generation (Anthropic call from the browser, as deployed, with the local fallback), the Web3Forms lead
 * e-mail (fetch + JSON, as deployed), the report preview / forecast charts, the toast, loading overlay,
 * Razorpay payment modal and the "payment verified" overlay.
 */

type Fields = {
  company: string;
  name: string;
  email: string;
  phone: string;
  industry: string;
  size: string;
  revenue: string;
  state: string;
  gbp: string;
  website: string;
  lead_source: string;
  lead_followup: string;
  hire_challenge: string;
  docs: string;
  growth_pattern: string;
  ops_challenge: string;
  blocker: string;
};

const EMPTY: Fields = {
  company: "",
  name: "",
  email: "",
  phone: "",
  industry: "",
  size: "",
  revenue: "",
  state: "",
  gbp: "",
  website: "",
  lead_source: "",
  lead_followup: "",
  hire_challenge: "",
  docs: "",
  growth_pattern: "",
  ops_challenge: "",
  blocker: "",
};

type FormData = {
  company?: string;
  name?: string;
  email?: string;
  phone?: string;
  industry?: string;
  size?: string;
  revenue?: string;
  state?: string;
  gbp?: string;
  website?: string;
  lead_source?: string;
  lead_followup?: string;
  hire_challenge?: string;
  docs?: string;
  growth_pattern?: string;
  ops_challenge?: string;
  blocker?: string;
};

type Company = {
  name: string;
  industry?: string;
  city?: string;
  logoEmoji?: string;
  description?: string;
  custom?: boolean;
};

type Scores = {
  overall: number;
  overallLabel: string;
  overallDesc: string;
  dimensions: { name: string; score: number; color: string; obs: string }[];
  topLeaks: { title: string; severity: string; impact: string }[];
  nextSteps: string[];
  projectedGrowthLift: number;
  estimatedMonthlyLeak: string;
};

type Validity = { cls: string; msgCls: string; msg: string; status: string };
const CLEAN: Validity = { cls: "form-input", msgCls: "field-msg", msg: "", status: "" };

function isValidEmail(email: string) {
  return /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email.trim()) && !email.includes("..");
}

function emailValidity(raw: string): { ok: boolean; v: Validity } {
  const val = raw.trim();
  if (!val) return { ok: false, v: CLEAN };
  if (isValidEmail(val)) {
    return {
      ok: true,
      v: { cls: "form-input ok-field", msgCls: "field-msg ok", msg: "✓ Valid email address", status: "✅" },
    };
  }
  let msg: string;
  if (!val.includes("@")) msg = "Missing @ symbol";
  else if (val.split("@")[1] && !val.split("@")[1].includes(".")) msg = "Domain must include a dot (e.g. gmail.com)";
  else msg = "Please enter a valid email (e.g. name@company.com)";
  return { ok: false, v: { cls: "form-input error-field", msgCls: "field-msg error", msg, status: "❌" } };
}

/** Returns the cleaned value (what the old script wrote back into the input) plus the validity display. */
function phoneValidity(raw: string): { value: string; ok: boolean; v: Validity } {
  let val = raw.replace(/\D/g, "");
  if (val.startsWith("91") && val.length > 10) val = val.slice(2);
  const value = val.slice(0, 10);
  if (!val) return { value, ok: false, v: CLEAN };
  if (val.length === 10 && /^[6-9]\d{9}$/.test(val)) {
    return {
      value,
      ok: true,
      v: { cls: "form-input ok-field", msgCls: "field-msg ok", msg: "✓ Valid Indian mobile number", status: "" },
    };
  }
  let msg: string;
  if (val.length < 10) msg = `${10 - val.length} more digit${10 - val.length > 1 ? "s" : ""} needed`;
  else if (!/^[6-9]/.test(val)) msg = "Must start with 6, 7, 8, or 9";
  else msg = "Enter a valid 10-digit Indian mobile number";
  return { value, ok: false, v: { cls: "form-input error-field", msgCls: "field-msg error", msg, status: "" } };
}

function cityToState(city: string) {
  const m: Record<string, string> = {
    Mumbai: "Maharashtra",
    Pune: "Maharashtra",
    Delhi: "Delhi",
    Bengaluru: "Karnataka",
    Bangalore: "Karnataka",
    Chennai: "Tamil Nadu",
    Hyderabad: "Telangana",
    Kolkata: "West Bengal",
    Ahmedabad: "Gujarat",
    Surat: "Gujarat",
    Jaipur: "Rajasthan",
    Bhubaneswar: "Odisha",
    Cuttack: "Odisha",
    Patna: "Bihar",
    Lucknow: "Uttar Pradesh",
    Noida: "Uttar Pradesh",
    Gurgaon: "Haryana",
    Chandigarh: "Punjab",
    Kochi: "Kerala",
    Indore: "Madhya Pradesh",
    Bhopal: "Madhya Pradesh",
  };
  for (const [k, v] of Object.entries(m)) {
    if ((city || "").toLowerCase().includes(k.toLowerCase())) return v;
  }
  return "";
}

function generateFallbackScores(fd: FormData): Scores {
  let digital = 50,
    website = 50,
    hiring = 50,
    ops = 50,
    growth = 50;
  if (fd.gbp && fd.gbp.includes("fully set up")) digital = 72;
  else if (fd.gbp && fd.gbp.includes("basic")) digital = 45;
  else if (fd.gbp && fd.gbp.includes("No —")) digital = 28;
  if (fd.website && fd.website.includes("No website")) website = 15;
  else if (fd.website && fd.website.includes("primary lead")) website = 78;
  else if (fd.website && fd.website.includes("not optimised")) website = 42;
  if (fd.hire_challenge && fd.hire_challenge.includes("No structured")) hiring = 32;
  else if (fd.hire_challenge && fd.hire_challenge.includes("role clarity")) hiring = 38;
  if (fd.docs && fd.docs.includes("Nothing")) ops = 22;
  else if (fd.docs && fd.docs.includes("Partially")) ops = 42;
  else if (fd.docs && fd.docs.includes("Fully")) ops = 78;
  if (fd.growth_pattern && fd.growth_pattern.includes("Plateau")) growth = 38;
  else if (fd.growth_pattern && fd.growth_pattern.includes("Consistent")) growth = 72;
  if (fd.lead_followup && fd.lead_followup.includes("automated")) growth = Math.max(growth, 65);
  const overall = Math.round((digital + website + hiring + ops + growth) / 5);
  return {
    overall,
    overallLabel: overall > 70 ? "Good" : overall > 55 ? "Moderate" : overall > 40 ? "At Risk" : "Critical",
    overallDesc: `Your business has a mixed growth profile with identified gaps across key areas. ${overall < 55 ? "Several high-priority leaks need immediate attention to unlock next-level growth." : "Targeted improvements can significantly accelerate your revenue and scaling trajectory."}`,
    dimensions: [
      { name: "Digital Presence", score: digital, color: "#CC2229", obs: "Online visibility needs improvement" },
      { name: "Website Effectiveness", score: website, color: "#0d6b5e", obs: "Lead capture not optimised" },
      { name: "Hiring & Workforce", score: hiring, color: "#c9a84c", obs: "Strengthen role definitions" },
      { name: "Operational Efficiency", score: ops, color: "#6b3fa0", obs: "Automation opportunities identified" },
      { name: "Growth & Scaling", score: growth, color: "#0d6b5e", obs: "Strong potential with right system" },
    ],
    topLeaks: [
      {
        title: "Weak Online Discoverability",
        severity: "Critical",
        impact: "Low Google presence means potential customers can't find you — losing revenue daily.",
      },
      {
        title: "Website Not Converting Visitors",
        severity: "High",
        impact: "Website generates awareness but lacks structured CTAs and lead capture, wasting traffic.",
      },
      {
        title: "No Structured Sales Follow-Up",
        severity: "High",
        impact: "Leads fall through without a systematic follow-up system, directly costing revenue.",
      },
    ],
    nextSteps: [
      "Optimise Google Business Profile with photos, posts, and review strategy",
      "Redesign website with clear CTAs and lead capture forms",
      "Implement structured hiring process with defined role clarity",
    ],
    projectedGrowthLift: 32,
    estimatedMonthlyLeak: "₹2.5L – ₹6L",
  };
}

function drawForecastChart(canvasId: string, labels: string[], data: number[], color: string) {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width,
    H = canvas.height;
  const pad = { top: 12, right: 16, bottom: 28, left: 36 };
  const chartW = W - pad.left - pad.right,
    chartH = H - pad.top - pad.bottom;
  const minV = Math.min(...data) * 0.97,
    maxV = Math.max(...data) * 1.03;
  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = "rgba(0,0,0,.07)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + chartH * (i / 4);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();
    ctx.fillStyle = "rgba(0,0,0,.3)";
    ctx.font = "9px Outfit,sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(String(Math.round(minV + (maxV - minV) * (1 - i / 4))), pad.left - 4, y + 3);
  }

  // X labels
  ctx.fillStyle = "rgba(0,0,0,.4)";
  ctx.font = "9px Outfit,sans-serif";
  ctx.textAlign = "center";
  labels.forEach((l, i) => {
    const x = pad.left + chartW * (i / (labels.length - 1));
    ctx.fillText(l, x, H - 6);
  });

  // Gradient fill
  const grad = ctx.createLinearGradient(0, pad.top, 0, H - pad.bottom);
  grad.addColorStop(0, color + "44");
  grad.addColorStop(1, color + "00");
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = pad.left + chartW * (i / (labels.length - 1));
    const y = pad.top + chartH * (1 - (v - minV) / (maxV - minV));
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(pad.left + chartW, H - pad.bottom);
  ctx.lineTo(pad.left, H - pad.bottom);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  data.forEach((v, i) => {
    const x = pad.left + chartW * (i / (labels.length - 1));
    const y = pad.top + chartH * (1 - (v - minV) / (maxV - minV));
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Dots
  data.forEach((v, i) => {
    const x = pad.left + chartW * (i / (labels.length - 1));
    const y = pad.top + chartH * (1 - (v - minV) / (maxV - minV));
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
  });
}

/** Returns a cancel function. */
function drawDonut(canvasId: string, score: number, color: string): () => void {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const cx = 90,
    cy = 90,
    r = 72,
    lw = 14;
  ctx.clearRect(0, 0, 180, 180);
  // Track
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI * 2 - Math.PI / 2);
  ctx.strokeStyle = "#eeecea";
  ctx.lineWidth = lw;
  ctx.lineCap = "round";
  ctx.stroke();
  // Animate fill
  let cur = 0;
  const target = (score / 100) * 360;
  let raf = 0;
  const step = () => {
    ctx.clearRect(0, 0, 180, 180);
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI * 2 - Math.PI / 2);
    ctx.strokeStyle = "#eeecea";
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, (cur / 180) * Math.PI - Math.PI / 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.stroke();
    if (cur < target) {
      cur = Math.min(cur + 3, target);
      raf = requestAnimationFrame(step);
    }
  };
  step();
  return () => cancelAnimationFrame(raf);
}

const LEVEL_COLOR: Record<string, string> = {
  Excellent: "#0d6b5e",
  Good: "#c9a84c",
  Moderate: "#e07b20",
  "At Risk": "#CC2229",
  Critical: "#a31a20",
};
const SEV_COLOR: Record<string, string> = { Critical: "#CC2229", High: "#e07b20", Medium: "#c9a84c" };

function setBodyOverflow(v: string) {
  document.body.style.overflow = v;
}
function newReportSuffix() {
  return Math.floor(1000 + Math.random() * 9000);
}
function makeToken(email: string, reportId: string) {
  return btoa(email + ":" + reportId + ":" + Date.now()).replace(/=/g, "");
}

export const OPEN_PAYMENT_EVENT = "gla:open-payment";

export default function AuditApp({ web3formsKey }: { web3formsKey: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [f, setF] = useState<Fields>(EMPTY);
  const [step, setStep] = useState(1);
  const [emailV, setEmailV] = useState<Validity>(CLEAN);
  const [phoneV, setPhoneV] = useState<Validity>(CLEAN);
  const [companyCls, setCompanyCls] = useState("form-input");
  const [dropdown, setDropdown] = useState<{ show: boolean; loading: boolean; results: Company[]; query: string }>({
    show: false,
    loading: false,
    results: [],
    query: "",
  });
  const [card, setCard] = useState<Company | null>(null);
  const [genVisible, setGenVisible] = useState(true);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [genPct, setGenPct] = useState(0);
  const [genText, setGenText] = useState("Analysing your business profile...");
  const [scores, setScores] = useState<Scores | null>(null);
  const [barsGo, setBarsGo] = useState(false);
  const [reportId, setReportId] = useState("");
  const [toast, setToast] = useState<{ msg: string; type: string; show: boolean }>({ msg: "", type: "", show: false });
  const [loading, setLoading] = useState<{ show: boolean; text: string }>({
    show: false,
    text: "Preparing Secure Report Delivery...",
  });
  const [payOpen, setPayOpen] = useState(false);
  const [payBtn, setPayBtn] = useState({ text: "Unlock & Download Report — ₹499", disabled: false });
  const [success, setSuccess] = useState<{ paymentId: string; url: string; email: string; reportId: string } | null>(
    null,
  );
  const countdownFill = useRef<HTMLDivElement>(null);

  // The old script's STATE object (values read at submit / payment time)
  const st = useRef<{
    email: string;
    reportId: string;
    formData: FormData;
    selectedCompany: Company | null;
    scores: Scores | null;
    paymentComplete: boolean;
    currentStep: number;
  }>({
    email: "",
    reportId: "",
    formData: {},
    selectedCompany: null,
    scores: null,
    paymentComplete: false,
    currentStep: 1,
  });
  const companyDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentQuery = useRef("");
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (companyDebounce.current) clearTimeout(companyDebounce.current);
      if (dropdownHideTimer.current) clearTimeout(dropdownHideTimer.current);
    };
  }, []);

  /* ─── TOAST / LOADING ─── */
  function showToast(msg: string, type = "") {
    setToast({ msg, type, show: true });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3500);
  }
  function showLoading(text = "Processing...") {
    setLoading({ show: true, text });
  }
  function hideLoading() {
    setLoading((l) => ({ ...l, show: false }));
  }

  const on = (key: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setF((p) => ({ ...p, [key]: value }));
  };

  /* ─── EMAIL / PHONE ─── */
  function onEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setF((p) => ({ ...p, email: e.target.value }));
    setEmailV(emailValidity(e.target.value).v);
  }
  function validateEmailLive() {
    return emailValidity(f.email);
  }
  function onPhoneChange(e: ChangeEvent<HTMLInputElement>) {
    const r = phoneValidity(e.target.value);
    setF((p) => ({ ...p, phone: r.value }));
    setPhoneV(r.v);
  }

  /* ─── COMPANY AUTOCOMPLETE ─── */
  function scheduleHideDropdown() {
    dropdownHideTimer.current = setTimeout(() => setDropdown((d) => ({ ...d, show: false })), 220);
  }
  function onCompanyChange(e: ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setF((p) => ({ ...p, company: val }));
    if (companyDebounce.current) clearTimeout(companyDebounce.current);
    if (dropdownHideTimer.current) clearTimeout(dropdownHideTimer.current);
    st.current.selectedCompany = null;
    setCard(null);
    if (val.length < 2) {
      setDropdown((d) => ({ ...d, show: false }));
      return;
    }
    currentQuery.current = val;
    setDropdown({ show: true, loading: true, results: [], query: val });
    companyDebounce.current = setTimeout(() => searchCompany(val), 500);
  }
  async function searchCompany(query: string) {
    if (query !== currentQuery.current) return;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 600,
          system:
            'Return ONLY raw JSON, no markdown. Given a company name query, return up to 5 matching Indian or global companies. Format: {"results":[{"name":"...","industry":"...","city":"...","logoEmoji":"...","description":"max 10 words"}]}. If no match, return {"results":[]}.',
          messages: [{ role: "user", content: `Companies matching: "${query}". Prefer Indian MSMEs and startups.` }],
        }),
      });
      if (!res.ok) throw new Error("API error " + res.status);
      const data = await res.json();
      const text = ((data.content || []) as { text?: string }[]).map((c) => c.text || "").join("");
      let parsed: { results?: Company[] } = { results: [] };
      try {
        parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      } catch {
        /* keep empty */
      }
      if (query !== currentQuery.current || !alive.current) return;
      setDropdown({ show: true, loading: false, results: (parsed.results || []).slice(0, 5), query });
    } catch {
      if (query !== currentQuery.current || !alive.current) return;
      // On API error, just show the "add custom" option
      setDropdown({ show: true, loading: false, results: [], query });
    }
  }
  function selectCompany(company: Company) {
    if (dropdownHideTimer.current) clearTimeout(dropdownHideTimer.current);
    st.current.selectedCompany = company;
    setF((p) => ({
      ...p,
      company: company.name,
      state: company.city && !p.state ? cityToState(company.city) || p.state : p.state,
    }));
    setCompanyCls("form-input ok-field");
    setDropdown((d) => ({ ...d, show: false }));
    setCard(company);
  }
  function selectOthers() {
    if (dropdownHideTimer.current) clearTimeout(dropdownHideTimer.current);
    const val = f.company.trim();
    const c: Company = { name: val, custom: true };
    st.current.selectedCompany = c;
    setCompanyCls("form-input ok-field");
    setDropdown((d) => ({ ...d, show: false }));
    setCard(c);
  }

  /* ─── STEP NAV ─── */
  function scrollToApply() {
    const apply = document.getElementById("apply");
    if (apply) window.scrollTo({ top: apply.offsetTop - 80, behavior: "smooth" });
  }
  function focusId(id: string) {
    document.getElementById(id)?.focus();
  }
  function nextStep(from: number) {
    const fd = st.current.formData;
    if (from === 1) {
      const company = f.company.trim();
      const name = f.name.trim();
      const email = f.email.trim();
      const phone = f.phone.replace(/\D/g, "");
      const industry = f.industry;
      const size = f.size;
      if (!company) {
        showToast("Please enter your company name.", "error");
        focusId("f_company");
        return;
      }
      if (!name) {
        showToast("Please enter your full name.", "error");
        focusId("f_name");
        return;
      }
      if (!isValidEmail(email)) {
        setEmailV(validateEmailLive().v);
        showToast("Please enter a valid email address.", "error");
        focusId("f_email");
        return;
      }
      if (!/^[6-9]\d{9}$/.test(phone)) {
        setPhoneV(phoneValidity(f.phone).v);
        showToast("Please enter a valid 10-digit Indian mobile number.", "error");
        focusId("f_phone");
        return;
      }
      if (!industry) {
        showToast("Please select your industry.", "error");
        return;
      }
      if (!size) {
        showToast("Please select your team size.", "error");
        return;
      }
      st.current.email = email;
      st.current.formData = {
        company,
        name,
        email,
        phone: "+91" + phone,
        industry,
        size,
        revenue: f.revenue,
        state: f.state,
      };
    }
    if (from === 2) {
      if (!f.gbp) {
        showToast("Please select your Google Business Profile status.", "error");
        return;
      }
      if (!f.website) {
        showToast("Please select your website status.", "error");
        return;
      }
      if (!f.lead_source) {
        showToast("Please select your primary lead source.", "error");
        return;
      }
      if (!f.lead_followup) {
        showToast("Please select your lead follow-up approach.", "error");
        return;
      }
      fd.gbp = f.gbp;
      fd.website = f.website;
      fd.lead_source = f.lead_source;
      fd.lead_followup = f.lead_followup;
    }
    if (from === 3) {
      if (!f.hire_challenge) {
        showToast("Please select your biggest hiring challenge.", "error");
        return;
      }
      if (!f.docs) {
        showToast("Please select your process documentation level.", "error");
        return;
      }
      if (!f.growth_pattern) {
        showToast("Please select your revenue growth pattern.", "error");
        return;
      }
      if (!f.ops_challenge) {
        showToast("Please select your biggest operational challenge.", "error");
        return;
      }
      // Web3Forms rejects the lead email without a captcha token. If the widget cannot load, still give the report.
      const captcha = readCaptcha(document.getElementById("step3"));
      if (!captcha.token && !captcha.unavailable) {
        showToast("Please tick the “I am human” box.", "error");
        return;
      }
      fd.hire_challenge = f.hire_challenge;
      fd.docs = f.docs;
      fd.growth_pattern = f.growth_pattern;
      fd.ops_challenge = f.ops_challenge;
      fd.blocker = f.blocker;
    }
    setStep(from + 1);
    st.current.currentStep = from + 1;
    scrollToApply();
    if (from === 3) generateReport();
  }
  function prevStep(from: number) {
    setStep(from - 1);
    st.current.currentStep = from - 1;
  }

  /* ─── REPORT GENERATION ─── */
  async function generateReport() {
    setGenVisible(true);
    setPreviewVisible(false);
    const texts = [
      "Analysing your business profile...",
      "Scoring execution indicators...",
      "Mapping growth leaks...",
      "Benchmarking against Indian MSMEs...",
      "Generating your report...",
    ];
    let pct = 0;
    const genInterval = setInterval(() => {
      pct = Math.min(pct + Math.random() * 12, 92);
      setGenPct(pct);
      const idx = Math.min(Math.floor(pct / 20), texts.length - 1);
      setGenText(texts[idx]);
    }, 600);

    st.current.reportId = "GLA-2026-" + newReportSuffix();
    setReportId(st.current.reportId);
    // ── SEND NEW LEAD EMAIL TO ORIGENNT ──
    sendLeadEmail();
    let sc: Scores | null = null;
    try {
      const fd = st.current.formData;
      const prompt = `You are a business growth analyst at ORIGENNT consulting. Based on the following business intake data, score this business on 5 dimensions (each 0-100) that match our Business Growth Diagnostic Report, and identify the top 3 growth leaks with specific impact.

Business Data:
- Company: ${fd.company}, Industry: ${fd.industry}, Size: ${fd.size}
- Revenue Band: ${fd.revenue || "not provided"}, State: ${fd.state || "not provided"}
- Google Business Profile: ${fd.gbp || "not provided"}
- Website status: ${fd.website || "not provided"}
- Primary lead source: ${fd.lead_source || "not provided"}
- Lead follow-up system: ${fd.lead_followup || "not provided"}
- Biggest hiring challenge: ${fd.hire_challenge || "not provided"}
- Process documentation: ${fd.docs || "not provided"}
- Revenue growth pattern: ${fd.growth_pattern || "not provided"}
- Biggest ops challenge: ${fd.ops_challenge || "not provided"}
- Primary blocker: ${fd.blocker || "not provided"}

Return ONLY this JSON (no markdown):
{
  "overall": <0-100 integer>,
  "overallLabel": "<Excellent|Good|Moderate|At Risk|Critical>",
  "overallDesc": "<2 sentence summary of this business situation>",
  "dimensions": [
    {"name":"Digital Presence","score":<0-100>,"color":"#CC2229","obs":"<8 word observation>"},
    {"name":"Website Effectiveness","score":<0-100>,"color":"#0d6b5e","obs":"<8 word observation>"},
    {"name":"Hiring & Workforce","score":<0-100>,"color":"#c9a84c","obs":"<8 word observation>"},
    {"name":"Operational Efficiency","score":<0-100>,"color":"#6b3fa0","obs":"<8 word observation>"},
    {"name":"Growth & Scaling","score":<0-100>,"color":"#0d6b5e","obs":"<8 word observation>"}
  ],
  "topLeaks": [
    {"title":"<leak title>","severity":"<High|Critical|Medium>","impact":"<1 sentence impact>"},
    {"title":"<leak title 2>","severity":"<High|Critical|Medium>","impact":"<1 sentence impact>"},
    {"title":"<leak title 3>","severity":"<High|Critical|Medium>","impact":"<1 sentence impact>"}
  ],
  "nextSteps": [
    "<Actionable recommended next step 1>",
    "<Actionable recommended next step 2>",
    "<Actionable recommended next step 3>"
  ],
  "projectedGrowthLift": <integer 15-55>,
  "estimatedMonthlyLeak": "<e.g. ₹2.5L – ₹6L>"
}`;
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1200,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (!res.ok) throw new Error("API " + res.status);
      const data = await res.json();
      const raw = ((data.content || []) as { text?: string }[]).map((c) => c.text || "").join("");
      sc = JSON.parse(raw.replace(/```json|```/g, "").trim());
    } catch {
      // Fallback scores if API fails
      sc = generateFallbackScores(st.current.formData);
    }
    clearInterval(genInterval);
    setGenPct(100);
    await new Promise((r) => setTimeout(r, 600));
    if (!alive.current || !sc) return;
    st.current.scores = sc;
    setScores(sc);
    setBarsGo(false);
    setGenVisible(false);
    setPreviewVisible(true);
    setTimeout(() => alive.current && setBarsGo(true), 100);
  }

  /* ─── LEAD EMAIL TO ORIGENNT via Web3Forms ─── */
  async function sendLeadEmail() {
    const fd = st.current.formData;
    const now = new Date();
    const dateStr = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    const rid = st.current.reportId;
    const subject = `NEW LEAD — Growth Leak Audit — ${fd.company || "Unknown"} — ${rid}`;
    const message =
      `NEW GROWTH LEAK AUDIT LEAD\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `Report ID: ${rid}\n` +
      `Submitted: ${dateStr}\n\n` +
      `── CONTACT DETAILS ──\n` +
      `Name:    ${fd.name || "—"}\n` +
      `Email:   ${fd.email || "—"}\n` +
      `Phone:   ${fd.phone || "—"}\n\n` +
      `── BUSINESS PROFILE ──\n` +
      `Company:  ${fd.company || "—"}\n` +
      `Industry: ${fd.industry || "—"}\n` +
      `Team Size:${fd.size || "—"}\n` +
      `Revenue:  ${fd.revenue || "—"}\n` +
      `State:    ${fd.state || "—"}\n\n` +
      `── DIGITAL PRESENCE ──\n` +
      `Google Business Profile: ${fd.gbp || "—"}\n` +
      `Website Status:          ${fd.website || "—"}\n` +
      `Primary Lead Source:     ${fd.lead_source || "—"}\n` +
      `Lead Follow-Up System:   ${fd.lead_followup || "—"}\n\n` +
      `── OPERATIONS & GROWTH ──\n` +
      `Hiring Challenge:    ${fd.hire_challenge || "—"}\n` +
      `Process Docs:        ${fd.docs || "—"}\n` +
      `Revenue Growth:      ${fd.growth_pattern || "—"}\n` +
      `Ops Challenge:       ${fd.ops_challenge || "—"}\n` +
      `Primary Blocker:     ${fd.blocker || "—"}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `ACTION: Contact this lead within 24 hours.\n` +
      `ORIGENNT Growth Audit System — origennt.com`;

    const captchaScope = document.getElementById("step3");
    try {
      saveSubmission("growth-leak-audit", { ...fd, report_id: rid });
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3formsKey,
          "h-captcha-response": readCaptcha(captchaScope).token,
          subject: subject,
          message: message,
          from_name: "ORIGENNT Growth Audit System",
          email: fd.email || "noreply@origennt.com",
          /* Extra structured fields shown in Web3Forms dashboard */
          report_id: rid,
          lead_name: fd.name || "",
          lead_phone: fd.phone || "",
          lead_company: fd.company || "",
          lead_industry: fd.industry || "",
          lead_revenue: fd.revenue || "",
          lead_state: fd.state || "",
        }),
      });
      const result = await res.json();
      if (!result.success) console.warn("Web3Forms:", result.message);
    } catch (e) {
      console.warn("Lead email failed silently:", e);
    }
    resetCaptcha(captchaScope);
  }

  /* ─── charts after the report renders ─── */
  useEffect(() => {
    if (!scores) return;
    const color = LEVEL_COLOR[scores.overallLabel] || "#CC2229";
    const cancelDonut = drawDonut("overallDonut", scores.overall, color);
    const lift = scores.projectedGrowthLift || 30;
    const months = ["Now", "M3", "M6", "M9", "M12"];
    const beforeIdx = [100, 103, 105, 107, 109];
    const afterIdx = [
      100,
      Math.round(100 + lift * 0.18),
      Math.round(100 + lift * 0.42),
      Math.round(100 + lift * 0.72),
      Math.round(100 + lift),
    ];
    const t = setTimeout(() => {
      drawForecastChart("chartBefore", months, beforeIdx, "#e07b20");
      drawForecastChart("chartAfter", months, afterIdx, "#0d6b5e");
    }, 200);
    return () => {
      cancelDonut();
      clearTimeout(t);
    };
  }, [scores]);

  /* ─── PAYMENT ─── */
  function openPaymentModal() {
    setPayOpen(true);
    setBodyOverflow("hidden");
    startCountdown();
  }
  function closePaymentModal() {
    setPayOpen(false);
    setBodyOverflow("");
  }
  function startCountdown() {
    const fill = countdownFill.current;
    if (!fill) return;
    fill.style.transition = "none";
    fill.style.width = "100%";
    setTimeout(() => {
      fill.style.transition = "width 180s linear";
      fill.style.width = "0%";
    }, 50);
  }
  useEffect(() => {
    const handler = () => openPaymentModal();
    window.addEventListener(OPEN_PAYMENT_EVENT, handler);
    return () => {
      window.removeEventListener(OPEN_PAYMENT_EVENT, handler);
      setBodyOverflow("");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  function initiatePayment() {
    setPayBtn({ text: "Opening Razorpay...", disabled: true });
    const options = {
      // key comes from NEXT_PUBLIC_RAZORPAY_KEY_ID (decision D8)
      amount: 58820,
      currency: "INR",
      name: "ORIGENNT Private Limited",
      description: "Growth Leak Audit — Executive Report Access",
      image: "https://origennt.com/favicon.ico",
      handler: function (response: { razorpay_payment_id: string }) {
        onPaymentSuccess(response);
      },
      prefill: { name: st.current.formData.name || "", email: st.current.email || "" },
      notes: {
        report_id: st.current.reportId,
        company: st.current.formData.company || "",
        service: "Growth Leak Audit Report",
      },
      theme: { color: "#CC2229" },
      modal: {
        ondismiss: function () {
          setPayBtn({ text: "Unlock & Download Report — ₹499", disabled: false });
          showToast("Payment cancelled. Your report remains locked.", "error");
        },
      },
    };
    const rzp = openLegacyRazorpay(options);
    // New: with no key configured (local builds) or the gateway script not loaded, nothing opens — don't leave the button stuck.
    if (!rzp) setPayBtn({ text: "Unlock & Download Report — ₹499", disabled: false });
  }
  function onPaymentSuccess(response: { razorpay_payment_id: string }) {
    st.current.paymentComplete = true;
    closePaymentModal();
    showLoading("Verifying payment & generating your secure download link...");
    setTimeout(() => {
      hideLoading();
      showDownloadSuccess(response.razorpay_payment_id);
    }, 2200);
  }
  function showDownloadSuccess(paymentId: string) {
    const signedToken = makeToken(st.current.email, st.current.reportId);
    const mockDownloadUrl = `https://reports.origennt.com/download/${st.current.reportId}?token=${signedToken}`;
    setSuccess({ paymentId, url: mockDownloadUrl, email: st.current.email, reportId: st.current.reportId });
    showToast("Report unlocked! Check your email for the download link.");
  }

  const lift = scores?.projectedGrowthLift || 30;
  const leak = scores?.estimatedMonthlyLeak || "₹2L – ₹5L";
  const lvlColor = scores ? LEVEL_COLOR[scores.overallLabel] || "#CC2229" : undefined;

  return (
    <>
      <div className="form-wrap">
        {/* Step indicators */}
        <div className="step-indicator" id="stepIndicator">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={`step-dot${i < step ? " done" : i === step ? " active" : ""}`} id={`dot${i}`}></div>
          ))}
        </div>
        {/* STEP 1 */}
        <div className={`form-step${step === 1 ? " active" : ""}`} id="step1">
          <div className="form-step-header">
            <div className="form-step-eyebrow">Step 1 of 4 · Business Profile</div>
            <div className="form-step-title">
              Tell us about
              <br />
              your business.
            </div>
          </div>
          <div className="form-row">
            {/* Company autocomplete */}
            <div className="form-group" style={{ position: "relative" }}>
              <label className="form-label">Company Name *</label>{" "}
              <input
                className={companyCls}
                id="f_company"
                type="text"
                placeholder="Start typing your company name..."
                autoComplete="off"
                value={f.company}
                onChange={onCompanyChange}
                onBlur={scheduleHideDropdown}
              />
              <div
                id="companyDropdown"
                className="company-dropdown"
                style={{ display: dropdown.show ? "block" : "none" }}
              >
                {dropdown.show && dropdown.loading ? (
                  <div className="company-dropdown-loading">
                    <div className="spinner" style={{ width: "16px", height: "16px", borderWidth: "2px" }}></div>{" "}
                    Searching...
                  </div>
                ) : null}
                {dropdown.show && !dropdown.loading ? (
                  <>
                    {dropdown.results.map((r, i) => (
                      <div
                        key={i}
                        className="company-option"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          selectCompany(r);
                        }}
                      >
                        <div className="company-option-icon">{r.logoEmoji || "🏢"}</div>
                        <div>
                          <div className="company-option-name">{r.name}</div>
                          <div className="company-option-meta">
                            {r.industry || ""}
                            {r.city ? " · " + r.city : ""}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div
                      className="company-option"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        selectOthers();
                      }}
                    >
                      <div className="company-option-icon">✏️</div>
                      <div>
                        <div className="company-option-others">+ Add &quot;{dropdown.query}&quot; manually</div>
                        <div className="company-option-meta">Not found above? Use this option</div>
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
              <div id="companyCard" className="company-card" style={{ display: card ? "flex" : "none" }}>
                {card && card.custom ? (
                  <>
                    <div className="company-card-logo">✏️</div>
                    <div className="company-card-info">
                      <div className="company-card-name">{card.name}</div>
                      <div className="company-card-desc">
                        Custom entry — we&apos;ll research this during the audit process.
                      </div>
                    </div>
                  </>
                ) : null}
                {card && !card.custom ? (
                  <>
                    <div className="company-card-logo">{card.logoEmoji || "🏢"}</div>
                    <div className="company-card-info">
                      <div className="company-card-name">{card.name}</div>
                      <div className="company-card-desc">
                        {card.industry || ""}
                        {card.city ? " · " + card.city : ""}
                        {card.description ? " — " + card.description : ""}
                      </div>
                      <a
                        href={
                          "https://www.google.com/search?q=" + encodeURIComponent((card.name || "") + " company India")
                        }
                        target="_blank"
                        className="company-card-link"
                      >
                        View on Google →
                      </a>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Your Name *</label>{" "}
              <input
                className="form-input"
                id="f_name"
                type="text"
                placeholder="Rajesh Kumar"
                value={f.name}
                onChange={on("name")}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <div style={{ position: "relative" }}>
                <input
                  className={emailV.cls}
                  id="f_email"
                  type="email"
                  placeholder="rajesh@company.com"
                  value={f.email}
                  onChange={onEmailChange}
                  onBlur={() => setEmailV(validateEmailLive().v)}
                />
                <div id="emailStatus" className="field-status">
                  {emailV.status}
                </div>
              </div>
              <div id="emailMsg" className={emailV.msgCls}>
                {emailV.msg}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "18px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontSize: "14px",
                    color: "var(--gt)",
                    fontWeight: "500",
                    zIndex: "1",
                  }}
                >
                  +91
                </span>{" "}
                <input
                  className={phoneV.cls}
                  id="f_phone"
                  type="tel"
                  placeholder="98765 43210"
                  style={{ paddingLeft: "52px" }}
                  maxLength={10}
                  value={f.phone}
                  onChange={onPhoneChange}
                  onBlur={() => setPhoneV(phoneValidity(f.phone).v)}
                />
              </div>
              <div id="phoneMsg" className={phoneV.msgCls}>
                {phoneV.msg}
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Industry *</label>{" "}
              <select className="form-select" id="f_industry" value={f.industry} onChange={on("industry")}>
                <option value="">Select industry</option>
                <option>Manufacturing</option>
                <option>Services / Consulting</option>
                <option>Technology / SaaS</option>
                <option>Retail / Distribution</option>
                <option>BFSI</option>
                <option>Healthcare</option>
                <option>Education</option>
                <option>Real Estate / Construction</option>
                <option>Logistics / Supply Chain</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Team Size *</label>{" "}
              <select className="form-select" id="f_size" value={f.size} onChange={on("size")}>
                <option value="">Select range</option>
                <option>1–10 employees</option>
                <option>11–25 employees</option>
                <option>26–50 employees</option>
                <option>51–100 employees</option>
                <option>101–250 employees</option>
                <option>251–500 employees</option>
                <option>500+ employees</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Annual Revenue Band</label>{" "}
              <select className="form-select" id="f_revenue" value={f.revenue} onChange={on("revenue")}>
                <option value="">Select range</option>
                <option>Under ₹25 Lakh</option>
                <option>₹25L – ₹1 Crore</option>
                <option>₹1 – ₹5 Crore</option>
                <option>₹5 – ₹25 Crore</option>
                <option>₹25 – ₹100 Crore</option>
                <option>₹100 Crore+</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">State of Operation *</label>
              <input
                className="form-input"
                id="f_state"
                type="text"
                placeholder="Odisha, Karnataka..."
                value={f.state}
                onChange={on("state")}
              />
            </div>
          </div>
          <button className="btn-form" onClick={() => nextStep(1)}>
            Continue — Execution Profile →
          </button>
          <p className="form-note">No payment required at this stage.</p>
        </div>
        {/* STEP 2 */}
        <div className={`form-step${step === 2 ? " active" : ""}`} id="step2">
          <div className="form-step-header">
            <div className="form-step-eyebrow">{"Step 2 of 4 · Digital & Online Presence"}</div>
            <div className="form-step-title">
              How visible is your
              <br />
              business <em>online?</em>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Do you have a Google Business Profile? *</label>{" "}
            <select className="form-select" id="f_gbp" value={f.gbp} onChange={on("gbp")}>
              <option value="">Select</option>
              <option>Yes — fully set up with reviews and photos</option>
              <option>Yes — basic info only, not optimised</option>
              <option>No — haven't set it up yet</option>
              <option>Not sure</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">How would you describe your website? *</label>{" "}
            <select className="form-select" id="f_website" value={f.website} onChange={on("website")}>
              <option value="">Select the most accurate</option>
              <option>No website at all</option>
              <option>Basic website — just information, no leads</option>
              <option>Website exists but not optimised for conversion</option>
              <option>Website generates some leads but could be better</option>
              <option>Website is our primary lead generation channel</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">How do most of your new customers find you? *</label>{" "}
            <select className="form-select" id="f_lead_source" value={f.lead_source} onChange={on("lead_source")}>
              <option value="">Select primary source</option>
              <option>Word of mouth / referrals only</option>
              <option>Google / online search</option>
              <option>Social media</option>
              <option>Direct outreach / cold calling</option>
              <option>Paid advertising</option>
              <option>No clear system — it varies</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Do you have a structured follow-up system for leads? *</label>{" "}
            <select className="form-select" id="f_lead_followup" value={f.lead_followup} onChange={on("lead_followup")}>
              <option value="">Select</option>
              <option>No — we follow up when we remember</option>
              <option>Basic follow-up via WhatsApp/calls</option>
              <option>Some CRM or tracking in place</option>
              <option>Fully automated follow-up system</option>
            </select>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn-form btn-back" onClick={() => prevStep(2)}>
              ← Back
            </button>{" "}
            <button className="btn-form" style={{ flex: "1" }} onClick={() => nextStep(2)}>
              {"Continue — Operations & Growth →"}
            </button>
          </div>
        </div>
        {/* STEP 3 */}
        <div className={`form-step${step === 3 ? " active" : ""}`} id="step3">
          <div className="form-step-header">
            <div className="form-step-eyebrow">{"Step 3 of 4 · Operations, Team & Growth"}</div>
            <div className="form-step-title">
              How is your
              <br />
              business <em>run internally?</em>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Biggest Hiring / Team Challenge *</label>{" "}
            <select
              className="form-select"
              id="f_hire_challenge"
              value={f.hire_challenge}
              onChange={on("hire_challenge")}
            >
              <option value="">Select the most accurate</option>
              <option>Finding qualified candidates</option>
              <option>High attrition / people leaving frequently</option>
              <option>Role clarity is missing — people unsure of duties</option>
              <option>Takes too long to hire / fill positions</option>
              <option>No structured HR or hiring process</option>
              <option>Manpower underutilised — wrong people in wrong roles</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">How documented are your core business processes? *</label>{" "}
            <select className="form-select" id="f_docs" value={f.docs} onChange={on("docs")}>
              <option value="">Select level</option>
              <option>Nothing documented — all in people's heads</option>
              <option>Some key processes documented informally</option>
              <option>Partially documented — major gaps</option>
              <option>Well documented but not consistently followed</option>
              <option>Fully documented and actively maintained</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Revenue Growth Pattern (last 2 years) *</label>{" "}
            <select
              className="form-select"
              id="f_growth_pattern"
              value={f.growth_pattern}
              onChange={on("growth_pattern")}
            >
              <option value="">Select description</option>
              <option>Consistent growth — hitting targets</option>
              <option>Inconsistent — some months good, some poor</option>
              <option>Plateau — same revenue band for 12+ months</option>
              <option>Declining — revenue dropping</option>
              <option>Early stage — less than 2 years operating</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Biggest Operational Challenge *</label>{" "}
            <select className="form-select" id="f_ops_challenge" value={f.ops_challenge} onChange={on("ops_challenge")}>
              <option value="">Select the most accurate</option>
              <option>Things fall through — no accountability system</option>
              <option>Founder doing everything — can't delegate</option>
              <option>No performance review or KPI system</option>
              <option>Manual processes causing errors and cost</option>
              <option>No visibility into team productivity or output</option>
              <option>Cost leakages — spending without tracking</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Primary Growth Blocker (in your own words)</label>{" "}
            <textarea
              className="form-textarea"
              id="f_blocker"
              placeholder="What is the single biggest thing preventing your business from growing to 2× its current size?"
              value={f.blocker}
              onChange={on("blocker")}
            />
          </div>
          <Captcha />
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn-form btn-back" onClick={() => prevStep(3)}>
              ← Back
            </button>{" "}
            <button className="btn-form" style={{ flex: "1" }} onClick={() => nextStep(3)}>
              {"Submit & Generate My Report →"}
            </button>
          </div>
        </div>
        {/* STEP 4: REPORT PREVIEW + PAYMENT */}
        <div className={`form-step${step === 4 ? " active" : ""}`} id="step4">
          <div className="form-step-header" style={{ textAlign: "center" }}>
            <div className="form-step-eyebrow">Step 4 of 4 · Your Audit Report</div>
            <div className="form-step-title">
              Your Growth Leak
              <br />
              Report is <em>Ready.</em>
            </div>
          </div>
          {/* GENERATING STATE */}
          <div
            id="reportGenerating"
            style={{ textAlign: "center", padding: "48px 0", display: genVisible ? "block" : "none" }}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
              <div className="spinner" style={{ width: "48px", height: "48px", borderWidth: "3px" }}></div>
            </div>
            <div
              style={{ fontSize: "16px", fontWeight: "500", color: "var(--black)", marginBottom: "8px" }}
              id="genStatusText"
            >
              {genText}
            </div>
            <div style={{ fontSize: "13px", color: "var(--gt)" }}>
              Scoring 47 execution indicators across 6 dimensions
            </div>
            <div
              style={{
                marginTop: "24px",
                height: "4px",
                background: "var(--gl)",
                maxWidth: "320px",
                marginLeft: "auto",
                marginRight: "auto",
                overflow: "hidden",
              }}
            >
              <div
                id="genProgressBar"
                style={{ height: "100%", background: "var(--red)", width: genPct + "%", transition: "width .6s ease" }}
              ></div>
            </div>
          </div>
          {/* REPORT PREVIEW (shown after generation) */}
          <div id="reportPreview" style={{ display: previewVisible ? "block" : "none" }}>
            {/* Overall Score Donut */}
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: "600",
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--gt)",
                  marginBottom: "16px",
                }}
              >
                Overall Growth Readiness Score
              </div>
              <div style={{ position: "relative", display: "inline-block" }}>
                <canvas id="overallDonut" width="180" height="180"></canvas>
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%,-50%)",
                    textAlign: "center",
                  }}
                >
                  <div
                    id="overallScoreNum"
                    style={{
                      fontFamily: "'Libre Baskerville',serif",
                      fontSize: "38px",
                      fontWeight: "400",
                      color: "var(--black)",
                      lineHeight: "1",
                    }}
                  >
                    {scores?.overall}
                  </div>
                  <div style={{ fontSize: "10px", color: "var(--gt)", fontWeight: "500" }}>/100</div>
                </div>
              </div>
              <div
                id="overallScoreLabel"
                style={{ marginTop: "14px", fontSize: "14px", fontWeight: "600", color: lvlColor }}
              >
                {scores ? scores.overallLabel + " Growth Potential" : null}
              </div>
              <div
                id="overallScoreDesc"
                style={{
                  fontSize: "13px",
                  color: "var(--gt)",
                  marginTop: "6px",
                  lineHeight: "1.6",
                  maxWidth: "480px",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                {scores?.overallDesc}
              </div>
            </div>
            {/* 6 Dimension Scores */}
            <div style={{ marginBottom: "36px" }}>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: "600",
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--gt)",
                  marginBottom: "20px",
                  textAlign: "center",
                }}
              >
                Execution Dimension Breakdown
              </div>
              <div id="dimensionBars" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {(scores?.dimensions || []).map((d, i) => {
                  const pct = Math.min(100, Math.max(0, d.score));
                  const scoreColor = pct >= 65 ? "#0d6b5e" : pct >= 45 ? "#e07b20" : "#CC2229";
                  return (
                    <div
                      key={i}
                      style={{ background: "var(--off)", padding: "16px 20px", borderLeft: `3px solid ${scoreColor}` }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "8px",
                        }}
                      >
                        <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--black)" }}>{d.name}</span>
                        <span
                          style={{
                            fontSize: "20px",
                            fontWeight: 700,
                            color: scoreColor,
                            fontFamily: "'Libre Baskerville',serif",
                          }}
                        >
                          {pct}
                          <span style={{ fontSize: "11px", color: "var(--gt)", fontFamily: "'Outfit',sans-serif" }}>
                            /100
                          </span>
                        </span>
                      </div>
                      <div
                        style={{
                          height: "6px",
                          background: "var(--gl)",
                          borderRadius: "2px",
                          overflow: "hidden",
                          marginBottom: "7px",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: barsGo ? pct + "%" : "0%",
                            background: scoreColor,
                            borderRadius: "2px",
                            transition: "width 1.2s cubic-bezier(.77,0,.18,1)",
                          }}
                          data-target={pct}
                          className="score-bar-fill"
                        ></div>
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--gt)" }}>{d.obs || ""}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Key Findings (blurred teaser) */}
            <div
              style={{
                background: "var(--off)",
                border: "1px solid var(--gl)",
                padding: "28px 32px",
                marginBottom: "28px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "var(--red)",
                  marginBottom: "16px",
                }}
              >
                ⚠ Top Growth Leaks Identified
              </div>
              <div id="topLeaks" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {(scores?.topLeaks || []).map((l, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      ...(i >= 1 ? { filter: "blur(" + i * 2.5 + "px)", opacity: 1 - i * 0.3 } : {}),
                    }}
                  >
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: SEV_COLOR[l.severity] || "#CC2229",
                        flexShrink: 0,
                        marginTop: "5px",
                      }}
                    ></div>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--black)" }}>
                        {l.title}{" "}
                        <span
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            letterSpacing: ".08em",
                            textTransform: "uppercase",
                            color: SEV_COLOR[l.severity] || "#CC2229",
                            marginLeft: "4px",
                          }}
                        >
                          {l.severity}
                        </span>
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--gt)", lineHeight: 1.6, marginTop: "2px" }}>
                        {l.impact}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Blur overlay on bottom 2 items */}
              <div
                style={{
                  position: "absolute",
                  bottom: "0",
                  left: "0",
                  right: "0",
                  height: "100px",
                  background: "linear-gradient(to bottom,transparent,var(--off))",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  paddingBottom: "14px",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: "600",
                    letterSpacing: ".08em",
                    color: "var(--gt)",
                    textTransform: "uppercase",
                  }}
                >
                  🔒 Full analysis unlocked after payment
                </div>
              </div>
            </div>
            {/* Report ID + Summary */}
            <div
              style={{
                background: "var(--black)",
                color: "var(--white)",
                padding: "24px 28px",
                marginBottom: "28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "10px",
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.4)",
                    marginBottom: "5px",
                  }}
                >
                  Report ID
                </div>
                <div
                  id="reportIdDisplay2"
                  style={{ fontFamily: "monospace", fontSize: "16px", color: "var(--white)", fontWeight: "600" }}
                >
                  {scores ? reportId : null}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontSize: "10px",
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.4)",
                    marginBottom: "5px",
                  }}
                >
                  Status
                </div>
                <div style={{ fontSize: "13px", color: "var(--gold)", fontWeight: "600" }}>● Ready to Unlock</div>
              </div>
            </div>
            {/* PAY CTA */}
            <div
              style={{
                textAlign: "center",
                background: "rgba(204,34,41,.04)",
                border: "1px solid rgba(204,34,41,.15)",
                padding: "32px",
              }}
            >
              <div style={{ fontSize: "22px", marginBottom: "12px" }}>🔐</div>
              <div
                style={{
                  fontFamily: "'Libre Baskerville',serif",
                  fontSize: "22px",
                  color: "var(--black)",
                  marginBottom: "8px",
                  lineHeight: "1.3",
                }}
              >
                Unlock Your Full 15-Page
                <br />
                Executive Audit Report
              </div>
              <div style={{ fontSize: "13px", color: "var(--gt)", lineHeight: "1.7", marginBottom: "24px" }}>
                Complete growth map · Fix priorities · Benchmarks · GST invoice · Secure PDF download
              </div>
              <button
                className="btn-form red"
                style={{ maxWidth: "400px", margin: "0 auto", fontSize: "14px", padding: "18px" }}
                onClick={openPaymentModal}
              >
                {" "}
                Download Full Report — ₹499 →{" "}
              </button>
              <div style={{ fontSize: "11px", color: "var(--gm)", marginTop: "14px" }}>
                One-time · Secured by Razorpay · GST invoice included · PDF delivered instantly
              </div>
            </div>
            {/* FORECAST CHARTS SECTION */}
            <div id="forecastSection" style={{ marginTop: "4px" }}>
              {scores ? (
                <>
                  {/* Monthly leak banner */}
                  <div
                    style={{
                      background: "linear-gradient(135deg,#CC2229,#a31a20)",
                      color: "#fff",
                      padding: "22px 28px",
                      marginBottom: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "20px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ fontSize: "32px" }}>⚠️</div>
                    <div>
                      <div
                        style={{
                          fontSize: "10px",
                          letterSpacing: ".24em",
                          textTransform: "uppercase",
                          opacity: 0.7,
                          marginBottom: "4px",
                        }}
                      >
                        Estimated Monthly Growth Leak
                      </div>
                      <div style={{ fontFamily: "'Libre Baskerville',serif", fontSize: "28px", fontWeight: 400 }}>
                        {leak}
                      </div>
                      <div style={{ fontSize: "12px", opacity: 0.65, marginTop: "3px" }}>
                        Revenue lost monthly due to identified gaps. Full breakdown in executive report.
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "8px" }}>
                    {/* Before chart */}
                    <div style={{ background: "var(--off)", padding: "22px" }}>
                      <div
                        style={{
                          fontSize: "10px",
                          fontWeight: 700,
                          letterSpacing: ".18em",
                          textTransform: "uppercase",
                          color: "var(--gt)",
                          marginBottom: "14px",
                        }}
                      >
                        📉 Without Fixing Leaks
                      </div>
                      <canvas id="chartBefore" width="260" height="140"></canvas>
                      <div style={{ fontSize: "11px", color: "var(--gt)", marginTop: "10px", textAlign: "center" }}>
                        Slow or stagnant growth — leaks compound over time
                      </div>
                    </div>
                    {/* After chart (blurred bottom half) */}
                    <div
                      style={{ background: "var(--off)", padding: "22px", position: "relative", overflow: "hidden" }}
                    >
                      <div
                        style={{
                          fontSize: "10px",
                          fontWeight: 700,
                          letterSpacing: ".18em",
                          textTransform: "uppercase",
                          color: "#0d6b5e",
                          marginBottom: "14px",
                        }}
                      >
                        📈 After ORIGENNT Intervention
                      </div>
                      <canvas id="chartAfter" width="260" height="140"></canvas>
                      <div
                        style={{
                          fontSize: "11px",
                          color: "#0d6b5e",
                          marginTop: "10px",
                          textAlign: "center",
                          fontWeight: 600,
                        }}
                      >
                        +{lift}% projected revenue lift in 12 months
                      </div>
                      {/* Blur overlay for freemium */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: "80px",
                          background: "linear-gradient(to bottom,transparent,var(--off))",
                          display: "flex",
                          alignItems: "flex-end",
                          justifyContent: "center",
                          paddingBottom: "10px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            letterSpacing: ".06em",
                            color: "var(--gt)",
                            textTransform: "uppercase",
                          }}
                        >
                          🔒 Full projection unlocked after payment
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Next Steps teaser */}
                  <div
                    style={{
                      background: "var(--black)",
                      color: "var(--white)",
                      padding: "24px 28px",
                      marginTop: "4px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "10px",
                        letterSpacing: ".22em",
                        textTransform: "uppercase",
                        color: "var(--red)",
                        marginBottom: "14px",
                      }}
                    >
                      ✅ Recommended Next Steps (Preview)
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {(scores.nextSteps || []).map((s, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            gap: "12px",
                            alignItems: "flex-start",
                            ...(i >= 1 ? { filter: "blur(" + i * 3 + "px)", opacity: 0.9 - i * 0.25 } : {}),
                          }}
                        >
                          <div
                            style={{
                              width: "22px",
                              height: "22px",
                              background: "var(--red)",
                              borderRadius: "50%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "11px",
                              fontWeight: 700,
                              flexShrink: 0,
                            }}
                          >
                            {i + 1}
                          </div>
                          <div
                            style={{
                              fontSize: "13px",
                              fontWeight: 300,
                              lineHeight: 1.6,
                              color: "rgba(255,255,255,.7)",
                            }}
                          >
                            {s}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: "16px", fontSize: "11px", color: "rgba(255,255,255,.3)" }}>
                      Full priority action framework (15 pages) included in the executive report.
                    </div>
                  </div>
                </>
              ) : null}
            </div>
            {/* Second CTA after charts */}
            <div style={{ textAlign: "center", padding: "28px 0 8px" }}>
              <button
                className="btn-form red"
                style={{ fontSize: "13px", padding: "16px 48px" }}
                onClick={openPaymentModal}
              >
                {" "}
                {"Unlock Full Report & Growth Plan — ₹499 →"}{" "}
              </button>
              <div style={{ fontSize: "11px", color: "var(--gm)", marginTop: "10px" }}>
                Includes the complete forecast, 15-page analysis, and priority action plan.
              </div>
            </div>
          </div>
        </div>
      </div>
      {mounted
        ? createPortal(
            <>
              {/* LOADING */}
              <div className={`loading-overlay${loading.show ? " show" : ""}`} id="loadingOverlay">
                <div className="spinner"></div>
                <div className="loading-text" id="loadingText">
                  {loading.text}
                </div>
              </div>
              {/* TOAST */}
              <div className={`toast${toast.type ? " " + toast.type : ""}${toast.show ? " show" : ""}`} id="toast">
                {toast.msg}
              </div>
              {/* PAYMENT MODAL */}
              <div className={`payment-overlay${payOpen ? " open" : ""}`} id="paymentModal">
                <div className="payment-box">
                  <button className="payment-close" onClick={closePaymentModal}>
                    ×
                  </button>
                  <div className="payment-lock-icon">🔐</div>
                  <h3>
                    Unlock Your
                    <br />
                    Executive Report
                  </h3>
                  <p>
                    Your business analysis is ready. Secure your report access and unlock operational insights prepared
                    specifically for your organisation.
                  </p>
                  <div className="payment-price-display">
                    <div className="ppd-label">One-Time Report Access</div>
                    <div className="ppd-amount">
                      <sup>₹</sup>499
                    </div>
                    <div className="ppd-note">+ GST · Permanent access · Instant delivery</div>
                  </div>
                  <div className="payment-features">
                    <div className="pf-item">15-page executive audit report</div>
                    <div className="pf-item">Hiring efficiency score &amp; benchmarks</div>
                    <div className="pf-item">Workforce gap identification</div>
                    <div className="pf-item">Operational leak map with fix priorities</div>
                    <div className="pf-item">Scalability readiness score</div>
                    <div className="pf-item">Growth infrastructure assessment</div>
                    <div className="pf-item">Strategic recommendations (C-suite ready)</div>
                  </div>
                  <button className="btn-form red" onClick={initiatePayment} id="payBtn" disabled={payBtn.disabled}>
                    {payBtn.text}
                  </button>
                  <div className="countdown-bar">
                    <div className="countdown-fill" id="countdownFill" ref={countdownFill}></div>
                  </div>
                  <div className="payment-security">
                    🔒 Secured by Razorpay · <span>₹499 charged only on successful payment</span>
                  </div>
                </div>
              </div>
              {success ? (
                <div
                  style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 9999,
                    background: "rgba(255,255,255,0.97)",
                    backdropFilter: "blur(12px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    textAlign: "center",
                    padding: "48px",
                  }}
                >
                  <div style={{ maxWidth: "520px" }}>
                    <div style={{ fontSize: "64px", marginBottom: "24px" }}>✅</div>
                    <h2
                      style={{
                        fontFamily: "'Libre Baskerville',serif",
                        fontSize: "36px",
                        fontWeight: 400,
                        color: "#0d0d0d",
                        marginBottom: "14px",
                        lineHeight: 1.2,
                      }}
                    >
                      Payment Verified.
                      <br />
                      Report Unlocked.
                    </h2>
                    <p style={{ fontSize: "15px", color: "#6b6660", lineHeight: 1.75, marginBottom: "8px" }}>
                      Payment ID:{" "}
                      <code style={{ fontSize: "12px", background: "#f7f6f4", padding: "3px 8px" }}>
                        {success.paymentId}
                      </code>
                    </p>
                    <p style={{ fontSize: "13px", color: "#6b6660", marginBottom: "32px", lineHeight: 1.6 }}>
                      Your secure download link and GST invoice have been sent to{" "}
                      <strong style={{ color: "#0d0d0d" }}>{success.email}</strong>. Link expires in 72 hours.
                    </p>
                    <a
                      href={success.url}
                      onClick={(e) => {
                        e.preventDefault();
                        showToast("In production: PDF download initiates here.");
                      }}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "12px",
                        fontSize: "14px",
                        fontWeight: 700,
                        letterSpacing: ".08em",
                        textTransform: "uppercase",
                        color: "#fff",
                        background: "#CC2229",
                        padding: "18px 40px",
                        textDecoration: "none",
                        marginBottom: "16px",
                      }}
                    >
                      ⬇ Download Executive Report (PDF)
                    </a>
                    <br />
                    <button
                      onClick={() => setSuccess(null)}
                      style={{
                        fontSize: "13px",
                        color: "#6b6660",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        marginTop: "8px",
                        fontFamily: "'Outfit',sans-serif",
                      }}
                    >
                      Close
                    </button>
                    <p style={{ fontSize: "11px", color: "#c2bfba", marginTop: "24px" }}>
                      Report ID: {success.reportId} · Secured by Razorpay · ORIGENNT Pvt Ltd
                    </p>
                  </div>
                </div>
              ) : null}
            </>,
            document.body,
          )
        : null}
    </>
  );
}
