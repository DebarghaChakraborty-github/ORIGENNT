"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { buildSearches, readHeader, readProfileSummary, readVals, scoreOf, type Link } from "./gciData";

/*
 * State of the old #gci-intelligence-interactions script (gci.html). The profile form (intro section)
 * and the score / report panels (#gci-results) sit in different sections, so the results live here and
 * both sides read them. Every field is `undefined` until the script would first have written it, so the
 * server-rendered markup is the old page's initial markup.
 */

export type Header = ReturnType<typeof readHeader>;

export type GciState = {
  score?: string;
  scoreNote?: string;
  pieVals?: number[];
  header?: Header;
  /** Bar rows, or "empty" for the "use the six sliders" message. */
  bars?: number[] | "empty";
  links?: Link[];
  /** Ratings the improvement plan was built from (gciStructuredResults). */
  actionsVals?: number[];
  /** Bumped whenever the structured results are rebuilt — the old evidence workbook was recreated empty. */
  workbookKey: number;
  reportTitle?: string;
  reportText?: string;
};

type Ctx = GciState & {
  /** Form submit: assessment + research plan, then scroll to #gci-results. */
  generate: () => void;
  /** "Open company research searches": research register only, then scroll to the links. */
  openResearch: () => void;
};

const GciContext = createContext<Ctx | null>(null);

export function useGci(): Ctx {
  const ctx = useContext(GciContext);
  if (!ctx) throw new Error("useGci outside <GciProvider>");
  return ctx;
}

const afterRender = (fn: () => void) => requestAnimationFrame(() => fn());

export function GciProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GciState>({ workbookKey: 0 });

  const generate = useCallback(() => {
    const p = readProfileSummary();
    const vals = readVals();
    // Build a transparent self-assessment only. No fabricated peer percentile is generated.
    const scored = vals.filter((v) => v > 0);
    const score = scoreOf(vals);
    setState((prev) => ({
      score: score === null ? "—" : String(score),
      scoreNote:
        score === null
          ? "You have not supplied ratings for the six dimensions. This score will remain unavailable until the assessment is completed."
          : "Preliminary self-reported readiness across " +
            scored.length +
            " rated dimensions. This is not an industry percentile or verified company ranking.",
      pieVals: vals,
      header: readHeader(score, vals),
      bars: scored.length ? vals : "empty",
      links: buildSearches(),
      actionsVals: vals,
      workbookKey: prev.workbookKey + 1,
      reportTitle: p.company + ": research plan generated",
      reportText:
        "Profile: " +
        p.industry +
        " · " +
        p.country +
        " · " +
        p.size +
        ". Comparison scope: " +
        p.scope +
        ". This free version generates targeted public-source searches and calculates a transparent self-assessment. Open the searches, verify the evidence, and enter comparable published metrics manually. It does not automatically read search results or claim to be an AI-generated report.",
    }));
    afterRender(() => document.getElementById("gci-results")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, []);

  const openResearch = useCallback(() => {
    const vals = readVals();
    setState((prev) => ({
      ...prev,
      links: buildSearches(),
      pieVals: vals,
      header: readHeader(scoreOf(vals), vals),
      reportTitle: "Public-source research register",
      reportText:
        "Search results are not automatically verified. Prioritise official sources, record dates and compare like-for-like metrics.",
      actionsVals: vals,
      workbookKey: prev.workbookKey + 1,
    }));
    afterRender(() =>
      document.getElementById("gciResearchLinks")?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }, []);

  const value = useMemo(() => ({ ...state, generate, openResearch }), [state, generate, openResearch]);
  return <GciContext.Provider value={value}>{children}</GciContext.Provider>;
}
