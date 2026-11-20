"use client";

import Link from "next/link";
import { Fragment, useState } from "react";

const systemData = {
  strategy: {
    no: "01",
    icon: "S",
    kicker: "STRATEGIC DIRECTION",
    title: "Strategy",
    sub: "Direction & growth",
    text: "Clarify the direction before building the operating system around it. Strategy sets the priorities that the rest of the business architecture must support.",
    connections: ["Organisation", "Operations", "Execution"],
  },
  organisation: {
    no: "02",
    icon: "O",
    kicker: "ORGANISATION ARCHITECTURE",
    title: "Organisation",
    sub: "Structure & ownership",
    text: "Translate direction into structure, governance and ownership so accountability is clear and the operating model can scale.",
    connections: ["Strategy", "Workforce", "Operations"],
  },
  operations: {
    no: "03",
    icon: "P",
    kicker: "OPERATING ARCHITECTURE",
    title: "Operations",
    sub: "Process & control",
    text: "Turn the model into repeatable processes, workflows and controls that make execution more consistent.",
    connections: ["Organisation", "Technology", "Execution"],
  },
  workforce: {
    no: "04",
    icon: "W",
    kicker: "WORKFORCE SYSTEM",
    title: "Workforce",
    sub: "Roles & capability",
    text: "Align roles, capability, hiring and people systems with the operating model the business actually needs.",
    connections: ["Organisation", "Operations", "Execution"],
  },
  technology: {
    no: "05",
    icon: "T",
    kicker: "TECHNOLOGY ENABLEMENT",
    title: "Technology",
    sub: "Systems & automation",
    text: "Connect digital systems, automation and data to the business workflow instead of treating technology as an isolated layer.",
    connections: ["Operations", "Analytics", "Execution"],
  },
  execution: {
    no: "06",
    icon: "E",
    kicker: "EXECUTION ENABLEMENT",
    title: "Execution",
    sub: "Delivery & tracking",
    text: "Move the designed system into implementation, tracking and delivery, closing the loop between strategy and operational reality.",
    connections: ["Strategy", "Operations", "Technology"],
  },
} as const;
type LayerKey = keyof typeof systemData;
const layers = Object.keys(systemData) as LayerKey[];

const method = [
  ["01", "Diagnose", "Understand the current state."],
  ["02", "Design", "Build the operating architecture."],
  ["03", "Enable", "Activate people, process & systems."],
  ["04", "Optimize", "Improve the execution loop."],
] as const;

// BUSINESS SYSTEM MAP — map nodes drive the detail panel; method steps highlight on click
export default function SystemMap() {
  const [layer, setLayer] = useState<LayerKey>("strategy");
  const [step, setStep] = useState(0);
  const d = systemData[layer];

  return (
    <section className="section dashboard orx-bi-final" id="dashboard">
      <div className="container">
        <div className="orx-bi-final-head reveal">
          <div>
            <div className="section-kicker">Business intelligence</div>
            <h2>
              See the business
              <br />
              <em>as a connected system.</em>
            </h2>
          </div>
          <div className="orx-bi-final-copy">
            <p>
              ORIGENNT looks across the operating system of a business — from strategic direction to execution — rather
              than treating each problem as an isolated service.
            </p>
            <span className="orx-framework-badge">
              <i></i> ORIGENNT BUSINESS SYSTEM MAP
            </span>
          </div>
        </div>
        <div className="orx-system-shell reveal">
          <div className="orx-system-map">
            <div className="orx-map-top">
              <span>01 / OPERATING ARCHITECTURE</span> <small>SELECT A LAYER TO EXPLORE</small>
            </div>
            <div className="orx-map-stage" id="orxMapStage">
              <svg className="orx-map-lines" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
                <path d="M150 105 L500 280 L850 105"></path>
                <path d="M120 280 L500 280 L880 280"></path>
                <path d="M150 455 L500 280 L850 455"></path>
              </svg>
              {layers.map((key) => (
                <Fragment key={key}>
                  {" "}
                  <button
                    className={`orx-map-node node-${key}${key === layer ? " active" : ""}`}
                    data-map-layer={key}
                    onClick={() => setLayer(key)}
                  >
                    <span>{systemData[key].no}</span>
                    <strong>{systemData[key].title}</strong>
                    <small>{systemData[key].sub}</small>
                    <b>↗</b>
                  </button>
                </Fragment>
              ))}
              <div className="orx-map-core">
                <div className="orx-core-pulse"></div>
                <span>ORIGENNT</span>{" "}
                <strong>
                  Business
                  <br />
                  Enablement
                </strong>{" "}
                <small>ONE CONNECTED MODEL</small>
              </div>
            </div>
            <div className="orx-map-legend">
              <span>
                <i className="legend-primary"></i> Core business layer
              </span>{" "}
              <span>
                <i className="legend-connection"></i> Connected relationship
              </span>{" "}
              <span>Framework architecture · not performance scoring</span>
            </div>
          </div>
          <aside className="orx-system-detail" id="orxSystemDetail">
            <div className="orx-detail-top">
              <span>SELECTED LAYER</span>
              <b id="orxDetailNo">{d.no}</b>
            </div>
            <div className="orx-detail-icon" id="orxDetailIcon">
              {d.icon}
            </div>
            <div className="orx-detail-kicker" id="orxDetailKicker">
              {d.kicker}
            </div>
            <h3 id="orxDetailTitle">{d.title}</h3>
            <p id="orxDetailText">{d.text}</p>
            <div className="orx-detail-links">
              <span>CONNECTED TO</span>
              <div id="orxDetailConnections">
                {d.connections.map((x) => (
                  <b key={x}>{x}</b>
                ))}
              </div>
            </div>
            <Link className="orx-detail-cta" href="/contact-us">
              Discuss this layer <span>↗</span>
            </Link>
          </aside>
        </div>
        <div className="orx-method-strip reveal">
          <div className="orx-method-intro">
            <span>02 / ORIGENNT METHOD</span>{" "}
            <strong>
              From diagnosis
              <br />
              to improvement.
            </strong>
          </div>
          {method.map(([no, title, text], i) => (
            <div key={no} className={`orx-method-step${i === step ? " active" : ""}`} onClick={() => setStep(i)}>
              <b>{no}</b>
              <strong>{title}</strong>
              <small>{text}</small>
            </div>
          ))}
        </div>
        <div className="orx-bi-foot reveal">
          <span>STRATEGY</span>
          <i></i>
          <span>ORGANISATION</span>
          <i></i>
          <span>OPERATIONS</span>
          <i></i>
          <span>WORKFORCE</span>
          <i></i>
          <span>TECHNOLOGY</span>
          <i></i>
          <span>EXECUTION</span>
        </div>
      </div>
    </section>
  );
}
