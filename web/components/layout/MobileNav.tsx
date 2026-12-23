"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { homeSection, routes } from "@/lib/routes";

type Props = { open: boolean; onClose: () => void };

const groups: { title: string; links: [string, string][] }[] = [
  {
    title: "What We Do",
    links: [
      ["Strategy & Advisory", "services"],
      ["Organisation Architecture", "services"],
      ["Operations Architecture", "services"],
      ["Workforce Strategy", "services"],
      ["Technology & Digital", "services"],
      ["Analytics & Intelligence", "services"],
      ["Execution Enablement", "services"],
      ["Business Transformation", "services"],
      ["Business Systems", "ecosystem"],
      ["Platform Integration", "ecosystem"],
      ["AI & Automation", "ecosystem"],
    ],
  },
  {
    title: "Industries",
    links: [
      ["Startups & MSMEs", "industries"],
      ["Manufacturing", "industries"],
      ["Retail & Consumer", "industries"],
      ["Technology", "industries"],
      ["Education", "industries"],
      ["Healthcare", "industries"],
      ["BFSI", "industries"],
      ["Infrastructure", "industries"],
      ["Social Sector", "industries"],
    ],
  },
];

const about: [string, string][] = [
  ["Who We Are", "about"],
  ["Positioning", "positioning"],
  ["Operating Model", "orx-framework"],
  ["Core Structure", "pillars"],
  ["Business Readiness Lens", "index"],
  ["Verified Credentials", "verified-credentials"],
];

function Group({ title, links, onClose }: { title: string; links: [string, string][]; onClose: () => void }) {
  return (
    <details className="mobile-nav-group">
      <summary>{title}</summary>
      <div className="mobile-nav-sub">
        {links.map(([label, id]) => (
          <a key={label} className="mobile-link" href={homeSection(id)} onClick={onClose}>
            {label}
          </a>
        ))}
      </div>
    </details>
  );
}

function NavLink({ id, label, onClose }: { id: string; label: string; onClose: () => void }) {
  return (
    <a className="mobile-nav-link mobile-link" href={homeSection(id)} onClick={onClose}>
      {label} <span>↗</span>
    </a>
  );
}

/** Mobile drawer + backdrop (the #mobileMenu layer of the old index.html). Its CSS lives in SiteHeader.module.css. */
export default function MobileNav({ open, onClose }: Props) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  return (
    <div id="mobileMenu" className={`mobile-menu-layer${open ? " open" : ""}`} aria-hidden={!open}>
      <button
        id="mobileBackdrop"
        className="mobile-backdrop"
        type="button"
        aria-label="Close menu"
        onClick={onClose}
      ></button>
      <aside className="mobile-menu-panel" aria-label="Mobile navigation">
        <button
          ref={closeButton}
          type="button"
          id="closeMenu"
          className="mobile-menu-close"
          aria-label="Close menu"
          onClick={onClose}
        >
          ×
        </button>
        <div className="mobile-menu-brand">
          <span>Management Consulting</span>
          ORIGENNT
        </div>
        {groups.map((g) => (
          <Group key={g.title} {...g} onClose={onClose} />
        ))}
        <NavLink id="business-services" label="Business Services" onClose={onClose} />{" "}
        <NavLink id="business-questions" label="Business Questions" onClose={onClose} />{" "}
        <NavLink id="approach" label="Our Approach" onClose={onClose} />{" "}
        <NavLink id="insights" label="Insights" onClose={onClose} />
        <Group title="About" links={about} onClose={onClose} />
        <NavLink id="careers" label="Careers" onClose={onClose} />
        <div className="mobile-nav-cta">
          <Link className="primary mobile-link" href={routes.contactUs} onClick={onClose}>
            Talk to ORIGENNT →
          </Link>
        </div>
      </aside>
    </div>
  );
}
