"use client";

import { Fragment, useRef, useState, type PointerEvent } from "react";

const data = {
  payments: {
    eyebrow: "01 / FINANCE",
    title: "Payment architecture",
    photo: "Financial infrastructure",
    text: "Money should move through a designed operating flow — not sit inside disconnected transactions, tools and spreadsheets.",
    items: ["Transaction flow", "Collection & reconciliation", "Finance visibility"],
    platforms: ["Razorpay", "Finance workflows", "MIS"],
  },
  business: {
    eyebrow: "02 / OPERATIONS",
    title: "Business systems",
    photo: "Operating environment",
    text: "Systems should give the business one operating language across customer management, workflow, reporting and control.",
    items: ["CRM & workflow", "Management information", "Automation & control"],
    platforms: ["CRM", "ERP / business suite", "Automation"],
  },
  commerce: {
    eyebrow: "03 / MARKET",
    title: "Commerce infrastructure",
    photo: "Commerce & fulfilment",
    text: "Commerce works when demand, transaction, inventory and fulfilment are connected into a coherent operating flow.",
    items: ["Demand & transaction", "Inventory visibility", "Fulfilment workflow"],
    platforms: ["E-commerce", "Inventory", "Fulfilment"],
  },
} as const;
type Layer = keyof typeof data;
const order: Layer[] = ["payments", "business", "commerce"];
const nodes = [
  { key: "payments", index: "01", name: "Payments", tag: "FINANCE" },
  { key: "business", index: "02", name: "Business systems", tag: "OPERATIONS" },
  { key: "commerce", index: "03", name: "Commerce", tag: "MARKET" },
] as const;
const sequence = ["CONNECT", "STRUCTURE", "INTEGRATE", "EXECUTE"];

// ECOSYSTEM / CONNECTED SYSTEM — layer map: click (or hover on desktop) a node, or "Explore next"
export default function Ecosystem() {
  const [current, setCurrent] = useState<Layer>("payments");
  const d = data[current];
  const idx = order.indexOf(current);
  const photos = useRef<(HTMLDivElement | null)[]>([]);

  // The photo follows the cursor very slightly (desktop only), as on the old page.
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (window.innerWidth < 900) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    photos.current.forEach((p, i) => {
      if (p) p.style.transform = order[i] === current ? `scale(1.025) translate(${x * 4}px,${y * 3}px)` : "";
    });
  }
  function onPointerLeave() {
    photos.current.forEach((p, i) => {
      if (p) p.style.transform = order[i] === current ? "scale(1)" : "";
    });
  }

  return (
    <section className="section ecosystem-system" id="ecosystem">
      <div className="container">
        <div className="ecosystem-intro reveal">
          <div>
            <div className="section-kicker">Ecosystem / 03</div>
            <h2>
              Structure the tools.
              <br />
              <em>Don't just add more.</em>
            </h2>
          </div>
          <div className="ecosystem-intro-copy">
            <p>Technology becomes valuable when it connects to the way the business actually operates.</p>
            <span className="ecosystem-rule"></span> <small>SELECT A LAYER TO EXPLORE THE SYSTEM</small>
          </div>
        </div>
        <div className="ecosystem-stage neo-dark reveal" data-eco={current}>
          <div className="ecosystem-visual" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
            <div className="ecosystem-photo-wrap">
              {order.map((key, i) => (
                <div
                  key={key}
                  ref={(el) => {
                    photos.current[i] = el;
                  }}
                  className={`ecosystem-photo photo-${key}${key === current ? " active" : ""}`}
                  aria-hidden="true"
                ></div>
              ))}
              <div className="ecosystem-photo-overlay"></div>
              <div className="photo-caption">
                <span>ORIGENNT / SYSTEM VIEW</span>
                <strong id="ecoPhotoCaption">{d.photo}</strong>
              </div>
            </div>
            <div className="ecosystem-map" aria-label="Interactive ecosystem map">
              <div className="map-orbit orbit-one"></div>
              <div className="map-orbit orbit-two"></div>
              <div className="map-line line-one"></div>
              <div className="map-line line-two"></div>
              <div className="map-line line-three"></div>
              <div className="map-line line-four"></div>
              {nodes.map((n) => (
                <button
                  key={n.key}
                  className={`eco-node node-${n.key}${n.key === current ? " active" : ""}`}
                  type="button"
                  data-eco-target={n.key}
                  onClick={() => setCurrent(n.key)}
                  onMouseEnter={() => {
                    if (window.innerWidth > 900) setCurrent(n.key);
                  }}
                >
                  <span className="node-index">{n.index}</span>
                  <strong>{n.name}</strong>
                  <small>{n.tag}</small>
                </button>
              ))}
              <div className="eco-core">
                <div className="core-ring"></div>
                <span>ORIGENNT</span> <small>OPERATING SYSTEM</small>
              </div>
            </div>
          </div>
          <div className="ecosystem-detail">
            <div className="detail-topline">
              <span id="ecoEyebrow">{d.eyebrow}</span> <span id="ecoStatus">CONNECTED</span>
            </div>
            <div className="detail-copy">
              <h3 id="ecoTitle">{d.title}</h3>
              <p id="ecoText">{d.text}</p>
            </div>
            <div className="detail-stack" id="ecoStack">
              {d.items.map((x, i) => (
                <div key={x}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{x}</strong>
                </div>
              ))}
            </div>
            <div className="detail-footer">
              <div className="eco-platforms" id="ecoPlatforms">
                {d.platforms.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
              <button
                className="eco-next"
                type="button"
                id="ecoNext"
                onClick={() => setCurrent(order[(idx + 1) % order.length])}
              >
                Explore next <span>→</span>
              </button>
            </div>
          </div>
        </div>
        <div className="ecosystem-sequence" aria-hidden="true">
          {sequence.map((label, i) => (
            <Fragment key={label}>
              {i > 0 && (
                <div className={`sequence-line${i - 1 < idx ? " done" : ""}`}>
                  <i></i>
                </div>
              )}
              <div className={`sequence-item${i === idx ? " active" : ""}`}>
                <span>{String(i + 1).padStart(2, "0")}</span> {label}
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
