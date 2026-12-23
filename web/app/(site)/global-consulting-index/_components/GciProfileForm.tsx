"use client";

import type { FormEvent, ReactNode } from "react";
import { useGci } from "./GciContext";
import { dims } from "./gciData";

/*
 * #gciProfileForm. The old script appended the six self-assessment selects after `.gci-check-row` at
 * runtime (plus a <style> for them — that CSS is in page.module.css via the port config); here they are
 * rendered in the same place from the start.
 */
export default function GciProfileForm({ before, after }: { before: ReactNode; after: ReactNode }) {
  const { generate } = useGci();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const company = (document.getElementById("gciCompany") as HTMLInputElement | null)?.value.trim();
    const industry = (document.getElementById("gciIndustry") as HTMLSelectElement | null)?.value;
    if (!company || !industry) {
      form.reportValidity();
      return;
    }
    generate();
  }

  return (
    <form className="gci-profile neo" id="gciProfileForm" onSubmit={onSubmit}>
      {before}
      <div className="gci-self-ratings">
        <div className="section-kicker" style={{ margin: "22px 0 12px" }}>
          OPTIONAL / RATE CURRENT READINESS (0–5)
        </div>
        {dims.map((d, i) => (
          <label className="gci-rating" key={d[0]}>
            <span>
              <b>{d[0]}</b>
              <small>{d[1]}</small>
            </span>
            <select aria-label={d[0] + " rating"} id={"gciDimension" + i} defaultValue="0">
              <option value="0">Not assessed</option>
              <option value="1">1 — Ad hoc</option>
              <option value="2">2 — Developing</option>
              <option value="3">3 — Defined</option>
              <option value="4">4 — Managed</option>
              <option value="5">5 — Optimised</option>
            </select>
          </label>
        ))}
      </div>
      {after}
    </form>
  );
}
