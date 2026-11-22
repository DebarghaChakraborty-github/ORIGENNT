"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { legacyRoutes } from "@/lib/routes";

/*
 * The dark left-sidebar navigation used by 29 old pages (about, services, strategy, …), plus the custom
 * cursor, the mobile hamburger and the overlay that come with it.
 *
 * The old pages had ~10 hand-copied versions of this sidebar. This is the one canonical menu (the most
 * common version: sections Consulting / HR Practice / Programs / Company, contact origennt@gmail.com + CIN),
 * with every link pointing at a real route (many old links pointed at services/*.html, which never existed).
 *
 * Styling comes from each page's own ported CSS (its CSS Module contains the sidebar rules it always had).
 * The old pages used two class-name sets for the same markup, so `classes` picks the set that page's CSS
 * knows, and `overlay` picks its overlay element ("overlay" + #overlay, or "overlay-m" + #overlayM).
 */

export type SidebarClasses = "classic" | "compact";

const CLASSNAMES = {
  classic: {
    section: "nav-section",
    label: "nav-section-label",
    bottom: "sidebar-bottom",
    bottomLabel: "sidebar-contact-label",
    bottomInfo: "sidebar-contact-info",
  },
  compact: { section: "nav-s", label: "nav-lbl", bottom: "sb-bot", bottomLabel: "sb-lbl", bottomInfo: "sb-info" },
} as const;

type NavItem = { label: string; href: string };
type NavSection = { title: string; items: NavItem[] };

const r = legacyRoutes;
export const sidebarSections: NavSection[] = [
  {
    title: "Consulting",
    items: [
      { label: "Management Consulting", href: r["management-consulting_.html"] },
      { label: "Strategy & Transformation", href: r["strategy.html"] },
      { label: "Organisation Design", href: r["organizational-design.html"] },
      { label: "Change Management", href: r["change-management.html"] },
    ],
  },
  {
    title: "HR Practice",
    items: [
      { label: "Talent Acquisition", href: r["talent-acquisition.html"] },
      { label: "Executive Search", href: r["executive-search.html"] },
      { label: "Payroll & Compliance", href: r["payroll-compliance.html"] },
      { label: "HR Analytics", href: r["hr-analytics.html"] },
      { label: "Learning & Development", href: r["learning-development.html"] },
    ],
  },
  {
    title: "Programs",
    items: [
      { label: "Internship Program", href: r["internship.html"] },
      { label: "Campus Recruitment", href: r["campus.html"] },
      { label: "Campus Ambassador", href: r["campus-ambassador.html"] },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: r["about.html"] },
      { label: "Our Approach", href: r["our-approach.html"] },
      { label: "Contact", href: r["contact.html"] },
      { label: "Insights", href: r["insights.html"] },
      { label: "Privacy Policy", href: r["privacy-policy.html"] },
      { label: "Terms of Use", href: r["terms-of-use.html"] },
    ],
  },
];

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
      <path d="M9 1l4 4-4 4M13 5H1" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

type Props = {
  /** Class-name set the page's CSS uses: "classic" (nav-section…) or "compact" (nav-s…). */
  classes: SidebarClasses;
  /** Overlay element the page's CSS styles ("overlay"→#overlay, "overlay-m"→#overlayM, "sb-overlay"→#sbOverlay). */
  overlay: "overlay" | "overlay-m" | "sb-overlay" | "none";
  /** false for old pages that had no mobile hamburger (their CSS doesn't hide one, so it would take up space). */
  hamburger?: boolean;
  /** Class the page's CSS uses for the open mobile sidebar (most pages "open"; web_digital pages "mobile-open"). */
  openClass?: string;
  /** Class added to the hamburger while open (only pages whose CSS styles it, e.g. web_digital: "open"). */
  hamburgerOpenClass?: string;
  /** href of the menu item to highlight (defaults to none). */
  active?: string;
  /** Page-specific sections some old pages added (shown before "Company"). */
  extraSections?: NavSection[];
};

export default function SidebarShell({
  classes,
  overlay,
  active,
  extraSections = [],
  openClass = "open",
  hamburgerOpenClass,
  hamburger = true,
}: Props) {
  const [open, setOpen] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const c = CLASSNAMES[classes];

  // Cursor dot follows the mouse; the ring eases after it (same maths as the old inline script).
  useEffect(() => {
    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0,
      frame = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const tick = () => {
      if (cursor.current) {
        cursor.current.style.left = mx + "px";
        cursor.current.style.top = my + "px";
      }
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring.current) {
        ring.current.style.left = rx + "px";
        ring.current.style.top = ry + "px";
      }
      frame = requestAnimationFrame(tick);
    };
    document.addEventListener("mousemove", onMove);
    tick();
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The canonical menu is longer than most old copies, so make sure the current page's item is visible.
  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>("#sidebar .sidebar-scroll");
    const current = scroller?.querySelector<HTMLElement>(".nav-link.active");
    if (!scroller || !current) return;
    const top = current.offsetTop - scroller.offsetTop;
    if (top + current.offsetHeight > scroller.scrollTop + scroller.clientHeight) {
      scroller.scrollTop = top - scroller.clientHeight / 2;
    }
  }, [active]);

  const sections = [...sidebarSections.slice(0, -1), ...extraSections, sidebarSections[sidebarSections.length - 1]!];
  const close = () => setOpen(false);

  return (
    <>
      <div className="cursor" id="cursor" ref={cursor}></div>
      <div className="cursor-ring" id="ring" ref={ring}></div>
      {hamburger && (
        <button
          className={`hamburger${open && hamburgerOpenClass ? " " + hamburgerOpenClass : ""}`}
          id="hamburger"
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      )}
      {overlay !== "none" && (
        <div
          className={`${overlay}${open ? " show" : ""}`}
          id={overlay === "overlay" ? "overlay" : overlay === "overlay-m" ? "overlayM" : "sbOverlay"}
          onClick={close}
        ></div>
      )}
      <aside className={`sidebar${open ? " " + openClass : ""}`} id="sidebar">
        <div className="sidebar-top">
          {/* Full page load to the homepage: its CSS names fonts these pages self-host (see lib/fonts/README.md). */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="logo">
            ORIGENNT<span className="logo-dot">.</span>
          </a>
        </div>
        <div className="sidebar-scroll">
          {sections.map((section) => (
            <div className={c.section} key={section.title}>
              <div className={c.label}>{section.title}</div>
              {section.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`nav-link${item.href === active ? " active" : ""}`}
                  onClick={close}
                >
                  {item.label} <Arrow />
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className={c.bottom}>
          <div className={c.bottomLabel}>Headquarters</div>
          <div className={c.bottomInfo}>
            Bhubaneswar, Odisha
            <br />
            <a href="mailto:origennt@gmail.com">origennt@gmail.com</a>
            <br />
            <small style={{ opacity: ".5", fontSize: "10px" }}>
              ORIGENNT PRIVATE LIMITED
              <br />
              CIN: U70200OD2025PTC051453 · Est. 25/11/2025
            </small>
          </div>
        </div>
      </aside>
    </>
  );
}
