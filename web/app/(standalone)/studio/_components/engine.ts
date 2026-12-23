/*
 * Preview engine of the old studio.html (section 3 "ENGINE"), ported 1:1 to TypeScript.
 *
 * The preview website inside each .frame is generated markup (../_data/siteTemplates.ts) that the old script
 * wrote with innerHTML and then decorated imperatively (hero canvas, background layer, custom cursor, tilt,
 * scroll reveal, mobile menu). React renders the .frame elements with no children and never touches what is
 * inside them; this engine owns that subtree, exactly like the old script did.
 *
 * The old script's globals (particleAnimId, scrollHandlers, cursorState, mobileNavOutsideHandlers) live on
 * the engine instance. `destroy()` stops every loop/listener when the page unmounts.
 */
import { FONT, THEME_MAP, type Theme } from "../_data/themes";
import { siteHTML, siteHTMLShop } from "../_data/siteTemplates";

export type FrameKey = "A" | "B";

/** Same shape and defaults as the old `state` object (+ UI-only flags used by StudioApp). */
export type StudioState = {
  device: string;
  compare: boolean;
  animation: boolean;
  current: string;
  currentB: string;
  activePanel: FrameKey;
  heroMode: string;
  bgAnim: string;
};

type CursorSlot = { raf: number | null; move: ((e: MouseEvent) => void) | null; leave: (() => void) | null };

export class StudioEngine {
  private particleAnimId: number | null = null;
  private scrollHandlers: Record<FrameKey, (() => void) | null> = { A: null, B: null };
  private cursorState: Record<FrameKey, CursorSlot> = {
    A: { raf: null, move: null, leave: null },
    B: { raf: null, move: null, leave: null },
  };
  private mobileNavOutsideHandlers: Record<string, (e: MouseEvent) => void> = {};
  private observers: IntersectionObserver[] = [];
  private frames = new Set<HTMLElement>();

  constructor(private readonly state: StudioState) {}

  applyTheme(frameEl: HTMLElement, themeKey: string) {
    const t = THEME_MAP[themeKey];
    if (!t) return;
    const state = this.state;
    this.frames.add(frameEl);
    frameEl.style.setProperty("--accent", t.colors.accent);
    frameEl.innerHTML = `<div class="site ${t.family} ${state.animation ? "" : "no-motion"}" style="
    --bg:${t.colors.bg}; --surface:${t.colors.surface}; --text:${t.colors.text}; --muted:${t.colors.muted};
    --accent:${t.colors.accent}; --accent2:${t.colors.accent2 || t.colors.accent}; --on-accent:${t.colors.onAccent};
    --border-color:${t.colors.border}; --neu-dark:${t.colors.neuDark || "rgba(0,0,0,.12)"}; --neu-light:${t.colors.neuLight || "rgba(255,255,255,.9)"};
    --font-display:${t.font.display}; --font-body:${t.font.body}; --font-mono:${FONT.mono};
    --radius-card:${t.radiusCard}; --radius-btn:${t.radiusBtn};
    --nav-bg:${t.colors.surface}; --hero-bg:${t.colors.bg}; --footer-bg:${t.colors.surface};
    --btn-bg:${t.colors.accent}; --btn-color:${t.colors.onAccent};
  ">${t.shop ? siteHTMLShop(t) : siteHTML(t)}</div>`;
    frameEl.scrollTop = 0;
    const frameKey: FrameKey = frameEl.id === "frameB" ? "B" : "A";
    this.applyHeroMode(frameEl);
    this.initInteractive(frameEl, t);
    this.applyBgAnim(frameEl, frameKey);
    this.setupScrollBehaviors(frameEl, frameKey, t);
    this.initScrollReveal(frameEl, t);
    this.initCursor(frameEl);
    this.initMobileNav(frameEl);
  }

  /* ---- Mobile hamburger menu: works across every theme family & both nav templates ---- */
  initMobileNav(frameEl: HTMLElement) {
    const frameKey = frameEl.id || "anon";
    if (this.mobileNavOutsideHandlers[frameKey])
      frameEl.removeEventListener("click", this.mobileNavOutsideHandlers[frameKey]);
    const navs: HTMLElement[] = [];
    frameEl.querySelectorAll<HTMLElement>(".s-nav").forEach((nav) => {
      const burger = nav.querySelector<HTMLElement>(".s-burger");
      const menu = nav.querySelector<HTMLElement>(".s-mobile-menu");
      if (!burger || !menu) return;
      navs.push(nav);
      const closeMenu = () => {
        nav.classList.remove("mobile-open");
        menu.classList.remove("open");
      };
      burger.onclick = (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.toggle("open");
        nav.classList.toggle("mobile-open", isOpen);
      };
      menu.querySelectorAll<HTMLElement>("li, a").forEach((item) => {
        item.onclick = closeMenu;
      });
    });
    const outsideHandler = (e: MouseEvent) => {
      navs.forEach((nav) => {
        if (!nav.contains(e.target as Node)) {
          nav.classList.remove("mobile-open");
          const m = nav.querySelector(".s-mobile-menu");
          if (m) m.classList.remove("open");
        }
      });
    };
    this.mobileNavOutsideHandlers[frameKey] = outsideHandler;
    frameEl.addEventListener("click", outsideHandler);
  }

  /* ---- Hero Style (independent of theme) ---- */
  applyHeroMode(frameEl: HTMLElement) {
    const state = this.state;
    const hero = frameEl.querySelector<HTMLElement>(".s-hero");
    if (!hero) return;
    hero.classList.remove("hero-mode-animated", "hero-mode-particles", "hero-mode-parallax");
    const oldCanvas = hero.querySelector(".hero-particles-canvas");
    if (oldCanvas) oldCanvas.remove();
    hero.onmousemove = null;
    hero.style.setProperty("--px", "0px");
    const innerEl = hero.querySelector<HTMLElement>(".s-hero-inner");
    if (innerEl) innerEl.style.transform = "";

    if (state.heroMode === "animated") {
      hero.classList.add("hero-mode-animated");
    } else if (state.heroMode === "particles") {
      hero.classList.add("hero-mode-particles");
      const canvas = document.createElement("canvas");
      canvas.className = "hero-particles-canvas";
      hero.insertBefore(canvas, hero.firstChild);
      this.initParticles(canvas);
    } else if (state.heroMode === "parallax") {
      hero.classList.add("hero-mode-parallax");
      hero.onmousemove = (e) => {
        if (!state.animation) return;
        const r = hero.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width - 0.5) * 24;
        const py = ((e.clientY - r.top) / r.height - 0.5) * 16;
        if (innerEl) innerEl.style.transform = `translate(${px}px, ${py}px)`;
      };
      hero.onmouseleave = () => {
        if (innerEl) innerEl.style.transform = "";
      };
    }
  }

  /* One shared animation id for both frames, as in the old script (see report: Panel A's particles freeze
     when Panel B starts its own). */
  initParticles(canvas: HTMLCanvasElement) {
    const state = this.state;
    if (this.particleAnimId) cancelAnimationFrame(this.particleAnimId);
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    if (!ctx || !parent) return;
    const resize = () => {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    const N = 46;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));
    const accent = getComputedStyle(parent).getPropertyValue("--accent") || "#c9a24b";
    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p) => {
        if (state.animation) {
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.6;
        ctx.fill();
      });
      ctx.globalAlpha = 0.18;
      for (let i = 0; i < N; i++)
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x,
            dy = pts[i].y - pts[j].y,
            d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      this.particleAnimId = requestAnimationFrame(frame);
    };
    frame();
  }

  /* ---- Interactive theme: tilt cards + cursor spotlight ---- */
  initInteractive(frameEl: HTMLElement, t: Theme) {
    if (t.family !== "fam-interactive") return;
    const spotlight = frameEl.querySelector<HTMLElement>("#spotlightEl");
    frameEl.onmousemove = (e) => {
      if (spotlight) {
        spotlight.style.left = e.clientX + "px";
        spotlight.style.top = e.clientY + "px";
      }
      const card = (e.target as Element).closest<HTMLElement>("[data-tilt]");
      frameEl.querySelectorAll<HTMLElement>("[data-tilt]").forEach((c) => {
        if (c !== card) c.style.transform = "";
      });
      if (card) {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
        card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
      }
    };
    frameEl.onmouseleave = () => {
      frameEl.querySelectorAll<HTMLElement>("[data-tilt]").forEach((c) => (c.style.transform = ""));
    };
  }

  /* ---- Background Animation (5 modes, independent of theme, scroll-reactive) ---- */
  applyBgAnim(frameEl: HTMLElement, frameKey: FrameKey) {
    const state = this.state;
    const site = frameEl.querySelector<HTMLElement>(".site");
    if (!site) return;
    const old = site.querySelector(".bg-anim-layer");
    if (old) old.remove();
    site.classList.remove("bg-anim-on");
    if (state.bgAnim === "none") return;
    site.classList.add("bg-anim-on");
    const layer = document.createElement("div");
    layer.className = "bg-anim-layer bg-anim-" + state.bgAnim;
    site.insertBefore(layer, site.firstChild);
    if (state.bgAnim === "particle-drift") {
      const canvas = document.createElement("canvas");
      layer.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      canvas.width = frameEl.clientWidth;
      canvas.height = Math.max(frameEl.scrollHeight, frameEl.clientHeight);
      const accent = getComputedStyle(site).getPropertyValue("--accent") || "#c9a24b";
      const N = 70;
      if (ctx)
        for (let i = 0; i < N; i++) {
          const x = Math.random() * canvas.width,
            y = Math.random() * canvas.height,
            r = Math.random() * 2 + 0.8;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.globalAlpha = Math.random() * 0.5 + 0.2;
          ctx.fill();
        }
    } else if (state.bgAnim === "morph-blobs") {
      layer.innerHTML = '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>';
    }
    const handler = this.scrollHandlers[frameKey];
    if (handler) handler();
  }

  /* ---- unified scroll behaviours: nav-on-scroll + background-animation scroll response ---- */
  setupScrollBehaviors(frameEl: HTMLElement, frameKey: FrameKey, t: Theme) {
    const state = this.state;
    const prev = this.scrollHandlers[frameKey];
    if (prev) frameEl.removeEventListener("scroll", prev);
    const handler = () => {
      const s = frameEl.scrollTop;
      const nav = frameEl.querySelector(".s-nav");
      if (nav && t.family === "fam-dynamic") nav.classList.toggle("scrolled", s > 40);
      const bgLayer = frameEl.querySelector<HTMLElement>(".bg-anim-layer");
      if (bgLayer) {
        if (state.bgAnim === "gradient-scroll") {
          bgLayer.style.filter = "hue-rotate(" + s * 0.15 + "deg)";
          bgLayer.style.backgroundPosition = s * 0.15 + "px " + s * 0.08 + "px";
        } else if (
          state.bgAnim === "grid-parallax" ||
          state.bgAnim === "morph-blobs" ||
          state.bgAnim === "particle-drift"
        ) {
          bgLayer.style.transform = "translateY(" + -s * 0.12 + "px)";
        }
      }
    };
    this.scrollHandlers[frameKey] = handler;
    frameEl.addEventListener("scroll", handler);
    handler();
  }

  /* ---- Scroll-reveal (fam-dynamic sections/cards fade+rise into view) ---- */
  initScrollReveal(frameEl: HTMLElement, t: Theme) {
    const site = frameEl.querySelector(".site");
    if (!site) return;
    site.querySelectorAll(".reveal").forEach((el) => el.classList.remove("reveal", "in-view"));
    if (t.family !== "fam-dynamic") return;
    const targets = site.querySelectorAll(".s-section, .practice-card, .card, .case-card, .price-card, .quote-card");
    targets.forEach((el) => el.classList.add("reveal"));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("in-view");
        });
      },
      { root: frameEl, threshold: 0.12 },
    );
    targets.forEach((el) => obs.observe(el));
    this.observers.push(obs);
  }

  /* ---- Animated custom cursor — now active site-wide across every theme ---- */
  initCursor(frameEl: HTMLElement) {
    const key: FrameKey = frameEl.id === "frameB" ? "B" : "A";
    const cs = this.cursorState[key];
    const site = frameEl.querySelector(".site");
    if (site) {
      site.querySelectorAll(".cursor-dot,.cursor-ring").forEach((el) => el.remove());
    }
    if (cs.move) frameEl.removeEventListener("mousemove", cs.move);
    if (cs.leave) frameEl.removeEventListener("mouseleave", cs.leave);
    if (cs.raf) cancelAnimationFrame(cs.raf);
    if (!site) return;
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    site.appendChild(dot);
    site.appendChild(ring);
    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;
    cs.move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      const target = e.target as Element;
      const hoverEl = target.closest
        ? target.closest(".btn,.card,.case-card,.practice-card,.price-card,.quote-card,a,.product-card,.chip,li")
        : null;
      ring.classList.toggle("cursor-hover", !!hoverEl);
    };
    cs.leave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    frameEl.addEventListener("mousemove", cs.move);
    frameEl.addEventListener("mouseleave", cs.leave);
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      cs.raf = requestAnimationFrame(loop);
    };
    loop();
  }

  /** Animation toggle: the old handler toggled .no-motion on every .site in the document. */
  setMotion(root: ParentNode) {
    root.querySelectorAll(".site").forEach((s) => s.classList.toggle("no-motion", !this.state.animation));
  }

  /** Stops everything the old page never had to stop (it was never unmounted). */
  destroy() {
    if (this.particleAnimId) cancelAnimationFrame(this.particleAnimId);
    this.particleAnimId = null;
    this.observers.forEach((o) => o.disconnect());
    this.observers = [];
    (["A", "B"] as FrameKey[]).forEach((k) => {
      const cs = this.cursorState[k];
      if (cs.raf) cancelAnimationFrame(cs.raf);
      cs.raf = null;
    });
    this.frames.forEach((frameEl) => {
      const k: FrameKey = frameEl.id === "frameB" ? "B" : "A";
      const cs = this.cursorState[k];
      if (cs.move) frameEl.removeEventListener("mousemove", cs.move);
      if (cs.leave) frameEl.removeEventListener("mouseleave", cs.leave);
      const sh = this.scrollHandlers[k];
      if (sh) frameEl.removeEventListener("scroll", sh);
      const mh = this.mobileNavOutsideHandlers[frameEl.id || "anon"];
      if (mh) frameEl.removeEventListener("click", mh);
      frameEl.onmousemove = null;
      frameEl.onmouseleave = null;
      frameEl.onscroll = null;
      frameEl.innerHTML = "";
    });
    this.frames.clear();
    this.scrollHandlers = { A: null, B: null };
    this.cursorState = { A: { raf: null, move: null, leave: null }, B: { raf: null, move: null, leave: null } };
    this.mobileNavOutsideHandlers = {};
  }
}
