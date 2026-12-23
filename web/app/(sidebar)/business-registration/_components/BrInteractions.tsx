"use client";

import { useEffect } from "react";

/*
 * Delegated class-toggle effects for the large static markup trees of the old page (entity tabs, document tabs,
 * compare filter, FAQ). The old script only toggled classes / row display, so the markup stays as server HTML.
 */
const ENTITY_IDS = ["pvt", "llp", "opc", "prop", "partner", "sec8", "nidhi", "producer"]; // .etab order
const DOCS_IDS = ["pvt", "llp", "opc", "prop2", "partner2", "sec8b"]; // .dtab order
const COMPARE_CATS = ["all", "liability", "compliance", "investment", "cost"]; // .cf-btn order

export default function BrInteractions() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;

      const etab = t.closest(".etab");
      if (etab) {
        const tabs = Array.from(document.querySelectorAll(".etab"));
        const id = ENTITY_IDS[tabs.indexOf(etab)];
        document.querySelectorAll(".etab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".entity-panel").forEach((p) => p.classList.remove("active"));
        etab.classList.add("active");
        document.getElementById("panel-" + id)?.classList.add("active");
        return;
      }

      const dtab = t.closest(".dtab");
      if (dtab) {
        const tabs = Array.from(document.querySelectorAll(".dtab"));
        const id = DOCS_IDS[tabs.indexOf(dtab)];
        document.querySelectorAll(".dtab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".docs-panel").forEach((p) => p.classList.remove("active"));
        dtab.classList.add("active");
        document.getElementById("dpanel-" + id)?.classList.add("active");
        return;
      }

      const cf = t.closest(".cf-btn");
      if (cf) {
        const btns = Array.from(document.querySelectorAll(".cf-btn"));
        const cat = COMPARE_CATS[btns.indexOf(cf)];
        document.querySelectorAll(".cf-btn").forEach((b) => b.classList.remove("active"));
        cf.classList.add("active");
        document.querySelectorAll<HTMLElement>(".compare-tbl tbody tr").forEach((row) => {
          if (cat === "all" || row.dataset.cat === cat) row.style.display = "";
          else row.style.display = "none";
        });
        return;
      }

      const faq = t.closest(".faq-q");
      if (faq && faq.parentElement) {
        const item = faq.parentElement;
        const was = item.classList.contains("open");
        document.querySelectorAll(".faq-item.open").forEach((i) => i.classList.remove("open"));
        if (!was) item.classList.add("open");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
