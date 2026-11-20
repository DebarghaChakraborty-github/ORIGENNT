"use client";

import type { MouseEvent, ReactNode } from "react";
import { useInsights } from "./InsightsProvider";

/** .ftab buttons + search box (was filterInsights / searchInsights). Counts are static, as in the old page. */
const TABS: { filter: string; label: string; count: string }[] = [
  { filter: "all", label: "All Insights", count: "28" },
  { filter: "workforce", label: "Workforce", count: "12" },
  { filter: "ops", label: "Operational", count: "9" },
  { filter: "growth", label: "Growth", count: "7" },
  { filter: "framework", label: "Framework", count: "4" },
  { filter: "community", label: "Community", count: "4" },
];

export default function FilterBar() {
  const { filter, setFilter, setSearch } = useInsights();
  return (
    <div className="filter-bar" id="filterBar">
      {TABS.map((t) => (
        <div
          key={t.filter}
          className={"ftab" + (filter === t.filter ? " active" : "")}
          data-filter={t.filter}
          onClick={() => setFilter(t.filter)}
        >
          {t.label} <span className="ftab-count">{t.count}</span>
        </div>
      ))}
      <div className="filter-search">
        <input
          className="search-input"
          type="text"
          placeholder="Search insights…"
          id="searchInput"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
}

/** Wraps static server markup so a click opens the reader for `articleId` (old onclick="openReader(0)"). */
export function ReaderTrigger({
  as = "div",
  articleId,
  stop = false,
  className,
  children,
}: {
  as?: "div" | "a";
  articleId: number;
  stop?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const { openReader } = useInsights();
  const onClick = (e: MouseEvent) => {
    if (stop) e.stopPropagation();
    openReader(articleId);
  };
  if (as === "a")
    return (
      <a className={className} onClick={onClick}>
        {children}
      </a>
    );
  return (
    <div className={className} onClick={onClick}>
      {children}
    </div>
  );
}
