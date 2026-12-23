"use client";

import { Fragment, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const data = [
  {
    name: "Strategic Clarity",
    sub: "Direction, priorities and alignment.",
    title: "Direction before acceleration.",
    kicker: "01 — STRATEGIC CLARITY",
    text: "Is the business clear about where it is going, what matters now and how decisions connect to the intended direction?",
    tags: ["Direction", "Priorities", "Alignment"],
    photo: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=88",
    alt: "Business leaders collaborating around a table",
  },
  {
    name: "Organisation",
    sub: "Roles, governance and accountability.",
    title: "Structure that makes ownership visible.",
    kicker: "02 — ORGANISATION",
    text: "Are responsibilities, governance and decision rights designed clearly enough for people to act without unnecessary friction?",
    tags: ["Roles", "Governance", "Accountability"],
    photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1800&q=88",
    alt: "Team working together in a modern office",
  },
  {
    name: "Operational Structure",
    sub: "Processes, workflows and control.",
    title: "Operations that can hold the load.",
    kicker: "03 — OPERATIONAL STRUCTURE",
    text: "Can the operating model translate intent into repeatable workflows, controls and measurable business processes?",
    tags: ["Processes", "Workflows", "Control"],
    photo: "https://images.unsplash.com/photo-1586528116493-da8e9d0d8d6c?auto=format&fit=crop&w=1800&q=88",
    alt: "Structured logistics and operational environment",
  },
  {
    name: "Workforce System",
    sub: "Capability, roles and performance.",
    title: "People architecture behind performance.",
    kicker: "04 — WORKFORCE SYSTEM",
    text: "Does the workforce system connect roles, capability, hiring, performance and development to the way the business actually operates?",
    tags: ["Capability", "Roles", "Performance"],
    photo: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=88",
    alt: "Workforce collaboration and team planning",
  },
  {
    name: "Technology Enablement",
    sub: "Systems, automation and data.",
    title: "Technology with operating context.",
    kicker: "05 — TECHNOLOGY ENABLEMENT",
    text: "Are digital systems, automation, data and AI being applied where they strengthen the operating model rather than simply add more tools?",
    tags: ["Systems", "Automation", "Data"],
    photo: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=88",
    alt: "Technology and digital systems environment",
  },
  {
    name: "Execution Discipline",
    sub: "Cadence, measurement and improvement.",
    title: "Execution that creates momentum.",
    kicker: "06 — EXECUTION DISCIPLINE",
    text: "Is there a management cadence that turns priorities into action, tracks movement and creates a mechanism for continuous improvement?",
    tags: ["Cadence", "Measurement", "Improvement"],
    photo: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1800&q=88",
    alt: "Business team executing a coordinated plan",
  },
] as const;
const pad2 = (n: number) => String(n).padStart(2, "0");

// ORIGENNT BUSINESS READINESS LENS — six dimensions (tabs, arrow keys) drive the photo and detail panel
export default function ReadinessLens() {
  const [current, setCurrent] = useState(0);
  const d = data[current];
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const select = (i: number) => setCurrent((i + data.length) % data.length);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + data.length) % data.length;
    select(next);
    buttons.current[next]?.focus();
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (window.innerWidth < 900) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const img = images.current[current];
    if (img) img.style.transform = `scale(1.065) translate(${x * 4}px,${y * 3}px)`;
  }
  function onPointerLeave() {
    images.current.forEach((img) => img && (img.style.transform = ""));
  }

  return (
    <section className="section readiness-lens" id="index">
      <div className="container">
        <div className="readiness-intro reveal">
          <div>
            <div className="section-kicker">ORIGENNT business readiness lens</div>
            <h2>
              See the business
              <br />
              <em>as a system.</em>
            </h2>
          </div>
          <div className="readiness-intro-copy">
            {" "}
            A structured ORIGENNT lens for examining the conditions that make a business easier to lead, operate, scale
            and transform. Explore each dimension to see what sits underneath it.{" "}
          </div>
        </div>
        <div className="readiness-stage" data-active={current}>
          <div className="readiness-visual reveal" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
            <div className="readiness-photo-stack">
              {data.map((p, i) => (
                <div key={i} className={`readiness-photo${i === current ? " active" : ""}`} data-photo={i}>
                  <img
                    ref={(el) => {
                      images.current[i] = el;
                    }}
                    src={p.photo}
                    alt={p.alt}
                  />
                </div>
              ))}
            </div>
            <div className="readiness-image-overlay"></div>
            <div className="readiness-visual-top">
              <span id="readinessIndex">{pad2(current + 1)} / 06</span>
              <span>ORIGENNT / DIAGNOSTIC LENS</span>
            </div>
            <div className="readiness-visual-bottom">
              <div>
                <span className="readiness-label" id="readinessLabel">
                  {d.kicker.replace(/^\d+ — /, "")}
                </span>
                <h3 id="readinessPhotoTitle">{d.title}</h3>
              </div>
              <button
                type="button"
                className="readiness-next"
                id="readinessNext"
                aria-label="Explore next readiness dimension"
                onClick={() => select(current + 1)}
              >
                →
              </button>
            </div>
          </div>
          <div className="readiness-panel reveal delay-1">
            <div className="readiness-panel-head">
              <span>Six dimensions</span> <span>Click to explore</span>
            </div>
            <div className="readiness-dimensions" role="tablist" aria-label="Business readiness dimensions">
              {data.map((dim, i) => (
                <Fragment key={dim.name}>
                  {i > 0 && " "}
                  <button
                    ref={(el) => {
                      buttons.current[i] = el;
                    }}
                    type="button"
                    className={`readiness-dimension${i === current ? " active" : ""}`}
                    role="tab"
                    aria-selected={i === current}
                    aria-controls="readinessDetailPanel"
                    data-index={i}
                    onClick={() => select(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                  >
                    <span className="rd-num">{pad2(i + 1)}</span>
                    <span>
                      <strong>{dim.name}</strong>
                      <small>{dim.sub}</small>
                    </span>
                    <i>↗</i>
                  </button>
                </Fragment>
              ))}
            </div>
            <div className="readiness-detail" id="readinessDetailPanel" role="tabpanel" aria-live="polite">
              <div className="readiness-detail-kicker" id="readinessDetailKicker">
                {d.kicker}
              </div>
              <p id="readinessDetailText">{d.text}</p>
              <div className="readiness-detail-tags" id="readinessTags">
                {d.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="readiness-footer reveal">
          <div className="readiness-system-line">
            <span></span>
            <strong>Not a ranking.</strong> A structured lens for a deeper business conversation.
          </div>
          <a href="#contact">
            Explore an ORIGENNT diagnostic conversation <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
