"use client";

import { useState, type ChangeEvent } from "react";

const tabs: { cat: string; label: string }[] = [
  { cat: "all", label: "All Services" },
  { cat: "b2c", label: "B2C — Individual" },
  { cat: "b2b", label: "B2B — HR & Talent" },
  { cat: "consulting", label: "Corporate Consulting" },
  { cat: "training", label: "Corporate Training" },
  { cat: "education", label: "Training & Education" },
  { cat: "bluecollar", label: "Blue/Grey Collar" },
  { cat: "facility", label: "Facility Management" },
  { cat: "tech", label: "Technology & AI-HR" },
  { cat: "partners", label: "Partnerships" },
  { cat: "research", label: "Research & Analytics" },
  { cat: "internships", label: "Internship Programs" },
];

const catKeys = [
  "b2c",
  "b2b",
  "consulting",
  "training",
  "education",
  "bluecollar",
  "facility",
  "tech",
  "partners",
  "research",
  "internships",
];

/** Applies the category + search filter to the server-rendered category blocks / cards (class toggles only). */
function applyFilters(activeCat: string, query: string): number {
  const q = query.toLowerCase().trim();
  let total = 0;
  for (const key of catKeys) {
    const block = document.getElementById(`cat-${key}`);
    if (!block) continue;
    if (!(activeCat === "all" || activeCat === key)) {
      block.classList.add("hidden");
      continue;
    }
    block.classList.remove("hidden");
    let visInCat = 0;
    block.querySelectorAll(".service-card").forEach((card) => {
      const name = (card.querySelector(".svc-name")?.textContent ?? "").toLowerCase();
      const match = !q || name.includes(q);
      card.classList.toggle("hidden", !match);
      if (match) visInCat++;
    });
    if (visInCat === 0) block.classList.add("hidden");
    total += visInCat;
  }
  const noResults = document.getElementById("noResults");
  if (noResults) noResults.style.display = total === 0 ? "block" : "none";
  return total;
}

/** Filter bar + count bar (tabs, live count, search box) of the old services page. */
export default function ServiceFilters() {
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [total, setTotal] = useState(173);

  const onTab = (cat: string) => {
    setActiveCat(cat);
    setTotal(applyFilters(cat, query));
  };
  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setTotal(applyFilters(activeCat, e.target.value));
  };

  return (
    <>
      {/* Filter Bar */}
      <div className="filter-bar" id="filterBar">
        {tabs.map((t) => (
          <div
            key={t.cat}
            className={`filter-tab${activeCat === t.cat ? " active" : ""}`}
            data-cat={t.cat}
            onClick={() => onTab(t.cat)}
          >
            {t.label}
          </div>
        ))}
      </div>
      {/* Count Bar */}
      <div className="count-bar">
        <div>
          <div className="count-text">Total Services</div>
          <div className="count-n" id="visibleCount">
            {total}
          </div>
        </div>
        <div className="search-box">
          <span className="search-icon">⌕</span>{" "}
          <input type="text" id="searchInput" placeholder="Search any service…" value={query} onChange={onSearch} />
        </div>
      </div>
    </>
  );
}
