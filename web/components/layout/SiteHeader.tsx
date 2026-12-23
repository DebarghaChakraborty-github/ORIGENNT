"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeSection, routes } from "@/lib/routes";
import { SELECT_SERVICE_EVENT } from "@/lib/events";
import MobileNav from "./MobileNav";
import s from "./SiteHeader.module.css";

const whatWeDo = [
  {
    title: "Business Structure",
    links: [
      ["Strategy & Advisory", "Strategy"],
      ["Organisation Architecture", "Organisation"],
      ["Operations Architecture", "Operations"],
      ["Workforce Strategy", "Workforce"],
    ],
  },
  {
    title: "Enablement",
    links: [
      ["Technology & Digital", "Technology"],
      ["Analytics & Intelligence", "Analytics"],
      ["Execution Enablement", "Execution"],
      ["Business Transformation", "Transformation"],
    ],
  },
] as const;

function selectService(key: string) {
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: key }));
}

/** Old behaviour of the ⌕ button: prompt, then scroll to the first heading/paragraph/link that matches. */
function searchPage() {
  const term = window.prompt("Search ORIGENNT");
  const normalized = term?.trim().toLowerCase();
  if (!normalized) return;
  const match = Array.from(document.querySelectorAll<HTMLElement>("h1,h2,h3,h4,p,a,li")).find((el) =>
    (el.textContent ?? "").toLowerCase().includes(normalized),
  );
  if (!match) {
    window.alert("No matching section was found.");
    return;
  }
  match.scrollIntoView({ behavior: "smooth", block: "center" });
  match.style.outline = "3px solid rgba(201,20,37,.35)";
  window.setTimeout(() => (match.style.outline = ""), 1800);
}

/**
 * Utility bar + primary navigation (with mega menus) + mobile drawer, from the old index.html.
 * Section links point at the homepage ("/#services"), so they also work from other pages.
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <a href="#main" style={{ position: "absolute", left: "-9999px", top: "auto" }}>
        Skip to content
      </a>

      <div className={`utility ${s.siteHeader}`}>
        <div className="container utility-inner">
          <div className="utility-group">
            <span>ORIGENNT PRIVATE LIMITED</span> <span>Bhubaneswar, India</span>{" "}
            <Link href={routes.careers}>Careers</Link> <a href={homeSection("insights")}>Insights</a>{" "}
            <Link href={routes.contactUs}>Contact</Link>
          </div>
          <div className="utility-group">
            <span>India</span> <span>English</span> <a href={homeSection("contact")}>WhatsApp</a>
          </div>
        </div>
      </div>

      <header className={`main-nav${scrolled ? " scrolled" : ""}`} id="mainNav">
        <div className="container nav-inner">
          <a className="logo" href={homeSection("top")} aria-label="ORIGENNT home">
            <Image
              className="brand-logo"
              src="/origennt-logo.png"
              alt="ORIGENNT — Where Talent Meets Strategy"
              width={1856}
              height={433}
              sizes="220px"
              preload
            />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <div className="nav-item has-menu">
              <button type="button">What We Do</button>
              <div className="mega">
                <div className="mega-grid">
                  {whatWeDo.map((col) => (
                    <div key={col.title}>
                      <h4>{col.title}</h4>
                      {col.links.map(([label, key]) => (
                        <a
                          key={key}
                          href={homeSection("services")}
                          data-service={key}
                          onClick={() => selectService(key)}
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  ))}
                  <div>
                    <h4>Implementation</h4>
                    <a href={homeSection("ecosystem")}>Business Systems</a>{" "}
                    <a href={homeSection("ecosystem")}>Platform Integration</a>{" "}
                    <a href={homeSection("ecosystem")}>{"AI & Automation"}</a>{" "}
                    <a href={homeSection("contact")}>Implementation Conversation</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item has-menu">
              <button type="button">Industries</button>
              <div className="mega">
                <div className="mega-grid">
                  <div>
                    <h4>{"Growth & Enterprise"}</h4>
                    <a href={homeSection("industries")}>Startups</a> <a href={homeSection("industries")}>MSMEs</a>{" "}
                    <a href={homeSection("industries")}>Manufacturing</a>{" "}
                    <a href={homeSection("industries")}>{"Retail & Consumer"}</a>
                  </div>
                  <div>
                    <h4>{"Knowledge & Services"}</h4>
                    <a href={homeSection("industries")}>Technology</a> <a href={homeSection("industries")}>Education</a>{" "}
                    <a href={homeSection("industries")}>Healthcare</a> <a href={homeSection("industries")}>BFSI</a>
                  </div>
                  <div>
                    <h4>{"Infrastructure & Society"}</h4>
                    <a href={homeSection("industries")}>Infrastructure</a>{" "}
                    <a href={homeSection("industries")}>Social Sector</a>{" "}
                    <a href={homeSection("industries")}>Multi-sector</a>{" "}
                    <Link href={routes.contactUs}>Discuss Your Context</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item">
              <a href={homeSection("business-services")}>Business Services</a>
            </div>
            <div className="nav-item">
              <a href={homeSection("business-questions")}>Business Questions</a>
            </div>
            <div className="nav-item">
              <a href={homeSection("approach")}>Our Approach</a>
            </div>
            <div className="nav-item">
              <a href={homeSection("insights")}>Insights</a>
            </div>

            <div className="nav-item has-menu">
              <button type="button">About</button>
              <div className="mega">
                <div className="mega-grid">
                  <div>
                    <h4>ORIGENNT</h4>
                    <a href={homeSection("about")}>Who We Are</a> <a href={homeSection("about")}>Positioning</a>{" "}
                    <a href={homeSection("about")}>Vision</a>
                  </div>
                  <div>
                    <h4>Framework</h4>
                    <a href={homeSection("approach")}>Operating Model</a>{" "}
                    <a href={homeSection("pillars")}>Core Structure</a>{" "}
                    <Link href={routes.globalConsultingIndex}>Global Consulting Index</Link>
                  </div>
                  <div>
                    <h4>Connect</h4>
                    <Link href={routes.contactUs}>Contact</Link> <a href={homeSection("contact")}>WhatsApp</a>{" "}
                    <Link href={routes.enquiry}>Send an Enquiry</Link>{" "}
                    <Link href={routes.partnerProgram}>Register as a Partner</Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav-item">
              <Link href={routes.careers}>Careers</Link>
            </div>
          </nav>

          <div className="nav-actions">
            <button className="icon-button" type="button" aria-label="Search" id="searchButton" onClick={searchPage}>
              ⌕
            </button>{" "}
            <Link className="primary-button" href={routes.contactUs}>
              Talk to ORIGENNT →
            </Link>{" "}
            <button
              ref={menuButton}
              className="menu-button"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              id="menuButton"
              onClick={() => setMenuOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
