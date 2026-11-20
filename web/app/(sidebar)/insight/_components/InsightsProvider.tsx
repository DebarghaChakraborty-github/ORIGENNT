"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ARTICLES, type Article } from "../_data/articles";

/*
 * Shared state of the old inline script: active filter, search text, how many cards are visible, the set of
 * liked articles and the article open in the reader modal.
 */

type Ctx = {
  filter: string;
  search: string;
  visibleCount: number;
  liked: ReadonlySet<number>;
  readerArticle: Article | null;
  filtered: Article[];
  setFilter: (f: string) => void;
  setSearch: (q: string) => void;
  loadMore: () => void;
  toggleLike: (id: number) => void;
  openReader: (id: number) => void;
  closeReader: () => void;
};

const InsightsContext = createContext<Ctx | null>(null);

export function useInsights(): Ctx {
  const ctx = useContext(InsightsContext);
  if (!ctx) throw new Error("useInsights must be used inside <InsightsProvider>");
  return ctx;
}

export function InsightsProvider({ children }: { children: ReactNode }) {
  const [filter, setFilterState] = useState("all");
  const [search, setSearchState] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [liked, setLiked] = useState<ReadonlySet<number>>(() => new Set());
  const [readerId, setReaderId] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      ARTICLES.filter((a) => {
        const matchCat = filter === "all" || a.cat === filter;
        const matchSearch =
          !search ||
          a.title
            .toLowerCase()
            .replace(/<[^>]+>/g, "")
            .includes(search) ||
          a.desc.toLowerCase().includes(search) ||
          a.author.toLowerCase().includes(search);
        return matchCat && matchSearch;
      }),
    [filter, search],
  );

  const setFilter = useCallback((f: string) => {
    setFilterState(f);
    setVisibleCount(6);
  }, []);
  const setSearch = useCallback((q: string) => {
    setSearchState(q.toLowerCase());
    setVisibleCount(6);
  }, []);
  const loadMore = useCallback(() => setVisibleCount((n) => n + 3), []);
  const toggleLike = useCallback((id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const openReader = useCallback((id: number) => {
    if (ARTICLES.some((a) => a.id === id)) setReaderId(id);
  }, []);
  const closeReader = useCallback(() => setReaderId(null), []);

  // Old script: body scroll is locked while the reader is open.
  useEffect(() => {
    if (readerId === null) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [readerId]);

  const readerArticle = useMemo(() => ARTICLES.find((a) => a.id === readerId) ?? null, [readerId]);

  const value: Ctx = {
    filter,
    search,
    visibleCount,
    liked,
    readerArticle,
    filtered,
    setFilter,
    setSearch,
    loadMore,
    toggleLike,
    openReader,
    closeReader,
  };

  return <InsightsContext.Provider value={value}>{children}</InsightsContext.Provider>;
}
