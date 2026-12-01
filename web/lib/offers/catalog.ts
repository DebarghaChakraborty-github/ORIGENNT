import "server-only";

/** Port of offers/api/catalog.js — the server-side price list (₹). The browser never sends an amount. */
export type Offer = { name: string; price: number; mrp: number };

export const CATALOG: Record<string, Offer> = {
  "msme-brand-growth": {
    name: "Brand Growth Accelerator — MSME Special",
    price: 4999,
    mrp: 24999,
  },
  "msme-operations": {
    name: "Operations Management Kit — MSME Special",
    price: 4999,
    mrp: 29999,
  },
  "startup-workforce": {
    name: "Startup Growth & Talent Support — Startup Offer",
    price: 9999,
    mrp: 49999,
  },
  "customer-acquisition-audit": {
    name: "Customer Acquisition Audit — Customer Acquisition",
    price: 4999,
    mrp: 9999,
  },
  "customer-retention-referral": {
    name: "Customer Retention & Referral Strategy — Customer Growth",
    price: 6999,
    mrp: 14999,
  },
  "sales-conversion-sprint": {
    name: "Sales Conversion Sprint — Customer Acquisition",
    price: 7999,
    mrp: 16999,
  },
  "digital-marketing-roadmap": {
    name: "Digital Marketing Roadmap — Marketing & Brand",
    price: 6999,
    mrp: 14999,
  },
  "brand-positioning-sprint": {
    name: "Brand Positioning Sprint — Marketing & Brand",
    price: 5999,
    mrp: 12999,
  },
  "social-media-starter": {
    name: "Social Media Starter Pack — Marketing & Brand",
    price: 4999,
    mrp: 9999,
  },
  "content-conversion-pack": {
    name: "Content That Converts Pack — Marketing & Brand",
    price: 4999,
    mrp: 10999,
  },
  "local-market-analysis": {
    name: "Local Market Analysis — Market Analysis",
    price: 7999,
    mrp: 16999,
  },
  "competitor-analysis": {
    name: "Competitor & Pricing Analysis — Market Analysis",
    price: 6999,
    mrp: 14999,
  },
  "go-to-market": {
    name: "Go-to-Market Strategy — Strategy & Advisory",
    price: 8999,
    mrp: 17999,
  },
  "business-profile": {
    name: "Business Profile & Pitch Deck — Strategy & Advisory",
    price: 7999,
    mrp: 15999,
  },
  "sales-kpi-system": {
    name: "Sales KPI & Pipeline System — Sales Operations",
    price: 6999,
    mrp: 14999,
  },
  "customer-experience": {
    name: "Customer Experience Review — Operations",
    price: 6999,
    mrp: 14999,
  },
  "workflow-automation": {
    name: "Digital Workflow Assessment — Operations",
    price: 6999,
    mrp: 14999,
  },
  "hr-policy-setup": {
    name: "HR Policy & Process Starter — People & HR",
    price: 7999,
    mrp: 16999,
  },
  "startup-launch": {
    name: "Startup Launch Readiness Pack — Startup Offer",
    price: 9999,
    mrp: 19999,
  },
  "business-performance-review": {
    name: "Business Performance Review — Strategy & Advisory",
    price: 4999,
    mrp: 7999,
  },
};
