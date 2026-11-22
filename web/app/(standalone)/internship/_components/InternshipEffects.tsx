"use client";

import { useEffect } from "react";

/*
 * The old page's inline script (everything except the Razorpay modal, which is InternshipRzpModal, and the
 * reveal observer, which is RevealObserver): custom cursor, scroll progress + sticky enroll button,
 * hamburger/sidebar, bar charts, counters, FAQ, long-term module accordion, the domain filter/sort system,
 * the mobile filter drawer. The markup is big and static (173 domain cards) and the old script only toggles
 * classes / sets text / reorders cards on it, so this is a delegated DOM-effects component (brief: allowed).
 *
 * Old inline attributes (onclick="toggleFilterGroup(..)", onchange="applyFilters()" and the onclick on the
 * active-filter tags) are re-implemented as delegated document listeners, so they also work inside the
 * cloned filter panel in the mobile drawer exactly like the inline attributes did.
 */
export default function InternshipEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const timers: number[] = [];
    const rafs: number[] = [];
    const on = (el: EventTarget, ev: string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn as EventListener, opts);
      cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
    };
    const $ = (id: string) => document.getElementById(id);

    /* CURSOR (desktop only) */
    if (window.matchMedia("(pointer:fine)").matches) {
      const cur = $("cursor"),
        ring = $("ring");
      let mx = 0,
        my = 0,
        rx = 0,
        ry = 0;
      on(document, "mousemove", (e: MouseEvent) => {
        mx = e.clientX;
        my = e.clientY;
      });
      const t = () => {
        if (cur && ring) {
          cur.style.left = mx + "px";
          cur.style.top = my + "px";
          rx += (mx - rx) * 0.12;
          ry += (my - ry) * 0.12;
          ring.style.left = rx + "px";
          ring.style.top = ry + "px";
        }
        rafs.push(requestAnimationFrame(t));
      };
      t();
    }

    /* SCROLL PROGRESS */
    on(window, "scroll", () => {
      const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      const bar = $("scrollBar");
      if (bar) bar.style.width = pct + "%";
      // Sticky enroll
      const se = $("stickyEnroll");
      if (se) {
        if (window.scrollY > 600) se.classList.add("show");
        else se.classList.remove("show");
      }
    });

    /* HAMBURGER / SIDEBAR */
    const ham = $("hamburger"),
      sb = $("sidebar"),
      ob = $("overlayBg");
    if (ham && sb && ob) {
      on(ham, "click", () => {
        const open = sb.classList.toggle("open");
        ob.classList.toggle("show", open);
        ham.setAttribute("aria-expanded", String(open));
      });
      on(ob, "click", () => {
        sb.classList.remove("open");
        ob.classList.remove("show");
        ham.setAttribute("aria-expanded", "false");
      });
      // Close sidebar on nav link click (mobile)
      sb.querySelectorAll(".nav-link").forEach((l) =>
        on(l, "click", () => {
          if (window.innerWidth < 900) {
            sb.classList.remove("open");
            ob.classList.remove("show");
          }
        }),
      );
    }

    /* BAR CHARTS */
    const bObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".mc-fill,.conv-fill").forEach((f, i) => {
              timers.push(window.setTimeout(() => f.classList.add("go"), i * 100));
            });
            bObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll(".market-chart,.conversion-band").forEach((el) => bObs.observe(el));
    cleanups.push(() => bObs.disconnect());

    /* COUNTER */
    const cObs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>(".counter").forEach((el) => {
              const tgt = parseFloat(el.dataset.target ?? ""),
                suf = el.dataset.suffix || "",
                isF = tgt % 1 !== 0,
                dur = 1800,
                start = performance.now();
              const fr = (now: number) => {
                const p = Math.min((now - start) / dur, 1),
                  ease = 1 - Math.pow(1 - p, 3),
                  v = isF ? (tgt * ease).toFixed(1) : Math.round(tgt * ease);
                el.textContent = String(v);
                const sup = document.createElement("sup");
                sup.textContent = suf;
                el.appendChild(sup);
                if (p < 1) rafs.push(requestAnimationFrame(fr));
              };
              rafs.push(requestAnimationFrame(fr));
            });
            cObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll(".outcomes-grid").forEach((el) => cObs.observe(el));
    cleanups.push(() => cObs.disconnect());

    /* FAQ */
    document.querySelectorAll(".faq-q").forEach((q) => {
      const toggle = () => {
        const item = q.closest(".faq-item");
        if (!item) return;
        const was = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
        if (!was) item.classList.add("open");
      };
      on(q, "click", toggle);
      on(q, "keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    /* LT MODULE ACCORDION */
    document.querySelectorAll(".lt-mod-header").forEach((h) => {
      on(h, "click", () => {
        const mod = h.closest(".lt-mod");
        if (!mod) return;
        const was = mod.classList.contains("open");
        document.querySelectorAll(".lt-mod").forEach((m) => m.classList.remove("open"));
        if (!was) mod.classList.add("open");
      });
    });

    /* FILTER GROUP TOGGLE (old onclick="toggleFilterGroup('fg-…')" on .filter-group-title; looked the group up by id) */
    on(document, "click", (e: MouseEvent) => {
      const title = (e.target as Element | null)?.closest?.(".filter-group-title");
      const id = title?.parentElement?.id;
      if (id && id.startsWith("fg-")) $(id)?.classList.toggle("collapsed");
    });

    /* DOMAIN FILTER SYSTEM */
    const searchEl = $("domainSearch") as HTMLInputElement | null;
    const checkedCat = () => document.querySelector<HTMLInputElement>('input[name="cat"]:checked');

    function updateCategoryCounts() {
      const cats = ["hr", "mkt", "fin", "ops", "tech", "other"];
      const all = document.querySelectorAll<HTMLElement>(".domain-card");
      const cAll = $("cnt-all");
      if (cAll) cAll.textContent = String(all.length);
      cats.forEach((c) => {
        const el = $("cnt-" + c);
        if (el) el.textContent = String([...all].filter((card) => card.dataset.cat === c).length);
      });
    }

    function updateActiveTags() {
      const search = searchEl!.value.trim();
      const catVal = checkedCat()!.value;
      const tags = $("activeFilterTags")!;
      const clearBtn = $("clearAllFilters")!;
      tags.innerHTML = "";
      let hasFilter = false;
      const addTag = (label: string, action: string) => {
        const d = document.createElement("div");
        d.className = "active-filter-tag";
        d.appendChild(document.createTextNode(label));
        const b = document.createElement("button");
        b.setAttribute("data-clear", action);
        b.textContent = "×";
        d.appendChild(b);
        tags.appendChild(d);
      };
      if (catVal !== "all") {
        hasFilter = true;
        const labels: Record<string, string> = {
          hr: "Human Resources",
          mkt: "Marketing",
          fin: "Finance",
          ops: "Operations",
          tech: "Technology",
          other: "Other / Admin",
        };
        addTag(labels[catVal], "cat");
      }
      if (search) {
        hasFilter = true;
        addTag('"' + search + '"', "search");
      }
      clearBtn.classList.toggle("show", hasFilter);
    }

    function applyFilters() {
      const search = searchEl!.value.toLowerCase().trim();
      const catVal = checkedCat()!.value;
      const cards = document.querySelectorAll<HTMLElement>(".domain-card");
      const sortVal = ($("domainSort") as HTMLSelectElement).value;

      // Filter
      let visible = 0;
      cards.forEach((card) => {
        const cat = card.dataset.cat;
        const name = (card.dataset.name ?? "").toLowerCase();
        const catMatch = catVal === "all" || cat === catVal;
        const searchMatch = !search || name.includes(search);
        const show = catMatch && searchMatch;
        card.classList.toggle("show", show);
        if (show) visible++;
      });

      $("domainVisibleCount")!.textContent = String(visible);

      // Sort
      const grid = $("domainGrid")!;
      const shown = [...cards].filter((c) => c.classList.contains("show"));
      if (sortVal === "az") shown.sort((a, b) => (a.dataset.name ?? "").localeCompare(b.dataset.name ?? ""));
      else if (sortVal === "za") shown.sort((a, b) => (b.dataset.name ?? "").localeCompare(a.dataset.name ?? ""));
      shown.forEach((c) => grid.appendChild(c));

      // Update counts
      updateCategoryCounts();
      updateActiveTags();
    }

    if (searchEl && $("domainGrid") && $("domainSort") && $("activeFilterTags") && $("clearAllFilters")) {
      // old onchange="applyFilters()" on the filter inputs and the sort select
      on(document, "change", (e: Event) => {
        const t = e.target as Element | null;
        if (t?.matches?.(".filter-opt input, #domainSort")) applyFilters();
      });
      // old onclick on the × button inside an active-filter tag
      on(document, "click", (e: MouseEvent) => {
        const b = (e.target as Element | null)?.closest?.("button[data-clear]");
        if (!b) return;
        if (b.getAttribute("data-clear") === "cat") {
          document.querySelector<HTMLInputElement>("input[name=cat][value=all]")!.checked = true;
        } else {
          searchEl.value = "";
        }
        applyFilters();
      });
      on($("clearAllFilters")!, "click", () => {
        document.querySelector<HTMLInputElement>('input[name="cat"][value="all"]')!.checked = true;
        searchEl.value = "";
        applyFilters();
      });
      on(searchEl, "input", applyFilters);
    }

    // Mobile filter drawer
    const mfBtn = $("mobileFilterBtn"),
      fd = $("filterDrawer"),
      fdClose = $("filterDrawerClose");
    function closeFilterDrawer() {
      if (!fd || !mfBtn) return;
      fd.classList.remove("open");
      fd.setAttribute("aria-hidden", "true");
      mfBtn.setAttribute("aria-expanded", "false");
      if (sb && ob && !sb.classList.contains("open")) ob.classList.remove("show");
    }
    if (mfBtn && fd && fdClose) {
      on(mfBtn, "click", () => {
        fd.classList.add("open");
        fd.setAttribute("aria-hidden", "false");
        ob?.classList.add("show");
        mfBtn.setAttribute("aria-expanded", "true");
        // Clone filter panel into drawer
        const clone = $("filterPanel")!.cloneNode(true) as HTMLElement;
        clone.id = "filterPanel-clone";
        clone.style.cssText = "display:block;width:100%;position:static;";
        const content = $("filterDrawerContent")!;
        content.innerHTML = "";
        content.appendChild(clone);
      });
      on(fdClose, "click", closeFilterDrawer);
      if (ob) on(ob, "click", closeFilterDrawer);
    }

    // Init counts
    updateCategoryCounts();

    return () => {
      cleanups.forEach((c) => c());
      timers.forEach((t) => clearTimeout(t));
      rafs.forEach((r) => cancelAnimationFrame(r));
    };
  }, []);

  return null;
}
