"use client";

import { useEffect } from "react";

/*
 * Class/style-only behaviour of the old founders_circle.html scripts, on the server-rendered markup.
 * Renders nothing. Content changes (nav menu, orbit, counters, checkout) live in their own components.
 *  - body.fc-page (the old <body class="fc-page">; the CSS keys off it)
 *  - hero slideshow (6 s) + dots (main script)
 *  - footer year (main script)
 *  - scroll progress bar width, reveal-on-scroll targets, custom cursor + magnetic buttons (motion script)
 *  - section "scenes": glow position, entrance class, scroll-tracked shift (fc-motion-plus-script)
 *  - market figures count-up + #market-context reveals (fc-market-numbers-script)
 */

function useBodyClass() {
  useEffect(() => {
    document.body.classList.add("fc-page");
    return () => document.body.classList.remove("fc-page");
  }, []);
}

function useHeroSlides() {
  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>(".fc-slide"));
    const dots = Array.from(document.querySelectorAll<HTMLElement>(".fc-dot"));
    let active = 0;
    let timer: number | null = null;
    const setSlide = (index: number) => {
      active = index;
      slides.forEach((s, i) => s.classList.toggle("active", i === index));
      dots.forEach((d, i) => d.classList.toggle("active", i === index));
    };
    const start = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = window.setInterval(() => setSlide((active + 1) % slides.length), 6000);
    };
    const handlers = dots.map((dot) => {
      const h = () => {
        setSlide(Number(dot.dataset.slide));
        if (timer) {
          clearInterval(timer);
          start();
        }
      };
      dot.addEventListener("click", h);
      return h;
    });
    start();
    return () => {
      if (timer) clearInterval(timer);
      dots.forEach((d, i) => d.removeEventListener("click", handlers[i]));
    };
  }, []);
}

function useYear() {
  useEffect(() => {
    const year = document.getElementById("fcYear");
    if (year) year.textContent = String(new Date().getFullYear());
  }, []);
}

function useMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(
      target: Window,
      type: K,
      fn: (e: WindowEventMap[K]) => void,
      opts?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn));
    };
    const onEl = (el: HTMLElement, type: string, fn: (e: Event) => void) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    // scroll progress bar (rendered at the end of the page)
    const fill = document.querySelector<HTMLElement>(".fc-motion-progress > span");
    const progress = () => {
      if (!fill) return;
      const max = document.documentElement.scrollHeight - innerHeight;
      fill.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    };
    on(window, "scroll", () => requestAnimationFrame(progress), { passive: true });
    progress();

    // reveal targets — same selector order (it drives the --fc-delay index), same delays
    const selectors = [
      ".fc-section-head",
      ".fc-perk",
      ".fc-price-card",
      ".fc-step",
      ".fc-audience-item",
      ".fc-format-card",
      ".fc-sme",
      ".fc-faq-item",
      ".fc-footer-top",
    ];
    const targets = [...new Set(selectors.flatMap((s) => Array.from(document.querySelectorAll<HTMLElement>(s))))];
    targets.forEach((el, i) => {
      el.classList.add("fc-reveal");
      if (el.matches(".fc-format-card")) el.classList.add(i % 2 ? "fc-reveal-right" : "fc-reveal-left");
      el.style.setProperty(
        "--fc-delay",
        (el.matches(".fc-perk,.fc-step,.fc-format-card,.fc-audience-item") ? (i % 4) * 75 : 0) + "ms",
      );
    });
    if ("IntersectionObserver" in window && !reduce) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("fc-visible");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
      );
      targets.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else targets.forEach((el) => el.classList.add("fc-visible"));

    // custom cursor + magnetic buttons
    if (fine && !reduce) {
      const dot = document.createElement("div");
      const ring = document.createElement("div");
      dot.className = "fc-cursor-dot";
      ring.className = "fc-cursor-ring";
      document.body.append(dot, ring);
      document.body.classList.add("fc-cursor-ready");
      let x = -50,
        y = -50,
        rx = -50,
        ry = -50,
        raf = 0;
      on(
        window,
        "pointermove",
        (e) => {
          x = e.clientX;
          y = e.clientY;
          dot.style.left = x + "px";
          dot.style.top = y + "px";
        },
        { passive: true },
      );
      const follow = () => {
        rx += (x - rx) * 0.2;
        ry += (y - ry) * 0.2;
        ring.style.left = rx + "px";
        ring.style.top = ry + "px";
        raf = requestAnimationFrame(follow);
      };
      follow();
      document
        .querySelectorAll<HTMLElement>("a,button,summary,.fc-perk,.fc-price-card,.fc-format-card")
        .forEach((el) => {
          onEl(el, "pointerenter", () => ring.classList.add("is-hover"));
          onEl(el, "pointerleave", () => ring.classList.remove("is-hover"));
        });
      document.querySelectorAll<HTMLElement>(".fc-button,.fc-nav-cta").forEach((el) => {
        onEl(el, "pointermove", (ev) => {
          const e = ev as PointerEvent;
          const r = el.getBoundingClientRect();
          el.style.translate =
            (e.clientX - r.left - r.width / 2) * 0.04 + "px " + (e.clientY - r.top - r.height / 2) * 0.06 + "px";
        });
        onEl(el, "pointerleave", () => (el.style.translate = ""));
      });
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        dot.remove();
        ring.remove();
        document.body.classList.remove("fc-cursor-ready");
      });
    }

    // section scenes (fc-motion-plus-script)
    const scenes = Array.from(document.querySelectorAll<HTMLElement>(".fc-section"));
    scenes.forEach((section, index) => {
      section.classList.add("fc-motion-scene");
      section.style.setProperty("--fc-glow-x", index % 2 ? "9%" : "56%");
    });
    if ("IntersectionObserver" in window && !reduce) {
      const sceneObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("fc-scene-entered");
              sceneObserver.unobserve(entry.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      scenes.forEach((s) => sceneObserver.observe(s));
      cleanups.push(() => sceneObserver.disconnect());
    } else scenes.forEach((s) => s.classList.add("fc-scene-entered"));
    if (!reduce && scenes.length) {
      let queued = false;
      const track = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          const vh = window.innerHeight || 1;
          scenes.forEach((section) => {
            const rect = section.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > vh) return;
            const center = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
            section.style.setProperty("--fc-scroll-shift", (center * 12).toFixed(2) + "px");
          });
          queued = false;
        });
      };
      on(window, "scroll", track, { passive: true });
      on(window, "resize", track, { passive: true });
      track();
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);
}

function useMarketNumbers() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const metrics = Array.from(document.querySelectorAll<HTMLElement>(".fc-market-count[data-count]"));
    const format = (value: number, decimals: number) =>
      Number(value).toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    let alive = true;
    const animate = (el: HTMLElement) => {
      if (el.dataset.counted === "true") return;
      el.dataset.counted = "true";
      const target = Number(el.dataset.count || 0);
      const decimals = Number(el.dataset.decimals || 0);
      const pad = Number(el.dataset.pad || 0);
      const render = (value: number) =>
        pad && decimals === 0 ? String(Math.round(value)).padStart(pad, "0") : format(value, decimals);
      el.classList.add("is-counting");
      if (reduce || !Number.isFinite(target)) {
        el.textContent = render(target);
        el.classList.remove("is-counting");
        return;
      }
      const start = performance.now(),
        duration = 1550;
      const tick = (now: number) => {
        if (!alive) return;
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3.6);
        el.textContent = render(target * eased);
        if (p < 1) requestAnimationFrame(tick);
        else {
          el.textContent = render(target);
          el.classList.remove("is-counting");
          el.classList.add("is-done");
        }
      };
      requestAnimationFrame(tick);
    };
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>("#market-context .fc-reveal"));
    const observers: IntersectionObserver[] = [];
    if ("IntersectionObserver" in window && !reduce) {
      const numberObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target as HTMLElement);
              numberObserver.unobserve(entry.target);
            }
          }),
        { threshold: 0.35, rootMargin: "0px 0px -6% 0px" },
      );
      metrics.forEach((el) => numberObserver.observe(el));
      const revealObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("fc-visible");
              revealObserver.unobserve(entry.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
      );
      revealTargets.forEach((el) => revealObserver.observe(el));
      observers.push(numberObserver, revealObserver);
    } else {
      metrics.forEach(animate);
      revealTargets.forEach((el) => el.classList.add("fc-visible"));
    }
    return () => {
      alive = false;
      observers.forEach((o) => o.disconnect());
    };
  }, []);
}

export default function FoundersEffects() {
  useBodyClass();
  useHeroSlides();
  useYear();
  useMotion();
  useMarketNumbers();
  return null;
}
