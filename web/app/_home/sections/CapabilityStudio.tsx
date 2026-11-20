"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SELECT_SERVICE_EVENT } from "@/lib/events";

const services = {
  Strategy: {
    title: "Strategy & Advisory",
    description:
      "Define direction, understand business context and connect strategic choices to a structured operating path.",
    items: [
      "Business strategy and strategic direction",
      "Growth and market strategy",
      "Commercial and operating alignment",
      "Transformation direction",
    ],
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=84",
  },
  Organisation: {
    title: "Organisation Architecture",
    description:
      "Structure roles, governance, reporting relationships and operating models around the way the business needs to work.",
    items: ["Organisation design", "Governance frameworks", "Role architecture", "Operating model design"],
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1400&q=84",
  },
  Operations: {
    title: "Operations Architecture",
    description:
      "Create system-driven workflows, process standards and platform alignment that support day-to-day operations.",
    items: ["Workflow design", "Process standardization", "Platform alignment", "Operating systems"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=84",
  },
  Workforce: {
    title: "Workforce Strategy",
    description:
      "Design workforce structures and hiring systems that connect roles, capability and operational requirements.",
    items: ["Role structuring", "Hiring systems", "Evaluation frameworks", "Workforce architecture"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=84",
  },
  Technology: {
    title: "Technology & Digital",
    description: "Use technology as an enablement layer by connecting digital platforms to real business workflows.",
    items: ["Digital enablement", "Business systems", "Automation", "Platform integration"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=84",
  },
  Analytics: {
    title: "Analytics & Intelligence",
    description:
      "Bring information into decision-making through structured analytics, reporting and business intelligence.",
    items: ["Business intelligence", "Dashboards", "Performance tracking", "Decision support"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=84",
  },
  Execution: {
    title: "Execution Enablement",
    description: "Coordinate people, platforms and performance tracking so strategic intent can move into execution.",
    items: ["Ecosystem coordination", "Platform integration", "Performance tracking", "Execution models"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=84",
  },
  Transformation: {
    title: "Business Transformation",
    description:
      "Translate transformation intent into structured operating changes, implementation pathways and continuous improvement.",
    items: ["Transformation direction", "Digital transformation", "Operating model change", "Implementation planning"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=84",
  },
} as const;

type ServiceKey = keyof typeof services;
const keys = Object.keys(services) as ServiceKey[];
const isServiceKey = (k: unknown): k is ServiceKey => typeof k === "string" && k in services;

// CAPABILITY STUDIO — capability index drives the detail panel (also selectable from the header mega menu)
export default function CapabilityStudio() {
  const [active, setActive] = useState<ServiceKey>("Strategy");
  const service = services[active];
  const index = String(keys.indexOf(active) + 1).padStart(2, "0");

  useEffect(() => {
    const onSelect = (e: Event) => {
      const key = (e as CustomEvent<unknown>).detail;
      if (isServiceKey(key)) setActive(key);
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  return (
    <section className="section dark orx-capability-studio" id="services">
      <div className="container">
        <div className="cap-studio-head reveal">
          <div>
            <div className="section-kicker">04 / CAPABILITY STUDIO</div>
            <h2>
              What can we
              <br />
              <em>build with you?</em>
            </h2>
          </div>
          <div className="cap-studio-intro">
            <p>
              Move through ORIGENNT's capability architecture. Each layer connects a business problem to the systems,
              decisions and execution required to solve it.
            </p>
            <Link href="/contact-us">
              Discuss a business challenge <span>↗</span>
            </Link>
          </div>
        </div>
        <div className="cap-studio-shell reveal">
          <aside className="cap-index" aria-label="Capability navigation">
            <div className="cap-index-head">
              <span>CAPABILITY MAP</span>
              <small>01 — 08</small>
            </div>
            <div className="cap-index-list" id="serviceList">
              {keys.map((key, i) => (
                <button
                  key={key}
                  type="button"
                  className={key === active ? "active" : undefined}
                  data-service={key}
                  onClick={() => setActive(key)}
                >
                  <span className="cap-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cap-name">{services[key].title}</span>
                  <span className="cap-arrow">↗</span>
                </button>
              ))}
            </div>
          </aside>
          <div className="cap-detail" id="serviceDetail">
            <div className="cap-detail-top">
              <div className="cap-status">
                <i></i>
                <span>SELECTED CAPABILITY</span>
                <b id="capIndexLabel">{index} / 08</b>
              </div>
              <div className="cap-context">ORIGENNT / BUSINESS ENABLEMENT</div>
            </div>
            <div className="cap-detail-body">
              <div className="cap-copy">
                <h3 id="serviceTitle">{service.title}</h3>
                <p id="serviceDescription">{service.description}</p>
                <div className="cap-work">
                  <span>WHAT WE STRUCTURE</span>
                  <ul id="serviceListDetail">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <Link className="cap-cta" href="/contact-us">
                  Discuss this capability <span>↗</span>
                </Link>
              </div>
              <div
                className="cap-visual"
                id="serviceVisual"
                role="img"
                aria-label={`${service.title} — ORIGENNT capability visual`}
                style={{ backgroundImage: `url('${service.image}')` }}
              >
                <div className="cap-visual-meta">
                  <span id="capVisualLabel">{service.title.toUpperCase()}</span>
                  <span>ORIGENNT</span>
                </div>
                <div className="cap-visual-shade"></div>
                <div className="cap-visual-grid"></div>
              </div>
            </div>
            <div className="cap-logic">
              <div>
                <span>01</span>
                <strong>Understand</strong>
                <small>Context</small>
              </div>
              <i></i>
              <div>
                <span>02</span>
                <strong>Structure</strong>
                <small>System</small>
              </div>
              <i></i>
              <div>
                <span>03</span>
                <strong>Enable</strong>
                <small>Capability</small>
              </div>
              <i></i>
              <div>
                <span>04</span>
                <strong>Execute</strong>
                <small>Outcome</small>
              </div>
            </div>
          </div>
        </div>
        <div className="cap-footer reveal">
          <span>ONE CONNECTED MODEL</span>
          <i></i>
          <span>STRATEGY</span>
          <i></i>
          <span>ORGANISATION</span>
          <i></i>
          <span>WORKFORCE</span>
          <i></i>
          <span>OPERATIONS</span>
          <i></i>
          <span>TECHNOLOGY</span>
          <i></i>
          <span>EXECUTION</span>
        </div>
      </div>
    </section>
  );
}
