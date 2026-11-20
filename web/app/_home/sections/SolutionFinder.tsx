"use client";

import Link from "next/link";
import { useState } from "react";

const solutionData = {
  Growth: {
    title: "Growth needs structure before acceleration.",
    text: "Start with strategy and operating architecture, then connect the required people, processes and execution systems.",
    items: ["Strategy & Advisory", "Growth & Market Strategy", "Operations Architecture", "Execution Enablement"],
  },
  "Fragmented Operations": {
    title: "Fragmentation is an operating-system problem.",
    text: "Map workflows, standardize processes and align the platforms that support the work.",
    items: ["Operations Architecture", "Process Standardization", "Platform Alignment", "Performance Tracking"],
  },
  Organisation: {
    title: "Organisation design should reflect how work actually moves.",
    text: "Clarify roles, governance and operating relationships before adding complexity.",
    items: ["Organisation Architecture", "Governance", "Role Structuring", "Operating Model"],
  },
  Workforce: {
    title: "Workforce systems connect people to the operating model.",
    text: "Structure roles, hiring systems and evaluation frameworks around business requirements.",
    items: ["Workforce Strategy", "Role Structuring", "Hiring Systems", "Evaluation Frameworks"],
  },
  "Digital Transformation": {
    title: "Technology works when it is connected to the business.",
    text: "Structure digital systems around workflows, information, automation and measurable operating needs.",
    items: ["Technology & Digital", "Business Systems", "Automation", "Analytics"],
  },
  Execution: {
    title: "Execution requires a control layer.",
    text: "Connect strategic intent with systems, processes, people and performance tracking.",
    items: ["Execution Enablement", "Platform Integration", "Performance Tracking", "Continuous Improvement"],
  },
} as const;

type Challenge = keyof typeof solutionData;
const isChallenge = (v: string): v is Challenge => v in solutionData;

// EXPLORE THE ORIGENNT SYSTEM — the challenge selector maps to a recommended capability stack
export default function SolutionFinder() {
  const [challenge, setChallenge] = useState<Challenge>("Growth");
  const data = solutionData[challenge];

  return (
    <section className="section" id="solution">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Explore the ORIGENNT system</div>
            <h2>Find your solution.</h2>
            <p className="section-intro">
              {" "}
              Select a business context and the page will map it to the relevant ORIGENNT capabilities.{" "}
            </p>
          </div>
          <span style={{ fontSize: "11px", color: "var(--red)" }}>Real challenges. Structured solutions. →</span>
        </div>
        <div className="solution-controls reveal">
          <div className="select-wrap">
            <label htmlFor="stageSelect">Business stage</label>{" "}
            <select id="stageSelect">
              <option>Startup / Early Stage</option>
              <option>Growing Business</option>
              <option>Established Business</option>
              <option>Enterprise</option>
            </select>
          </div>
          <div className="select-wrap">
            <label htmlFor="challengeSelect">Business challenge</label>{" "}
            <select
              id="challengeSelect"
              value={challenge}
              onChange={(e) => isChallenge(e.target.value) && setChallenge(e.target.value)}
            >
              <option>Growth</option>
              <option>Fragmented Operations</option>
              <option>Organisation</option>
              <option>Workforce</option>
              <option>Digital Transformation</option>
              <option>Execution</option>
            </select>
          </div>
          <div className="select-wrap">
            <label htmlFor="functionSelect">Function</label>{" "}
            <select id="functionSelect">
              <option>Leadership</option>
              <option>Operations</option>
              <option>People / HR</option>
              <option>Technology</option>
              <option>Sales / Growth</option>
              <option>Finance / Governance</option>
            </select>
          </div>
          <div className="select-wrap">
            <label htmlFor="industrySelect">Industry</label>{" "}
            <select id="industrySelect">
              <option>Multi-sector</option>
              <option>Healthcare</option>
              <option>Manufacturing</option>
              <option>{"Retail & Consumer"}</option>
              <option>Education</option>
              <option>BFSI</option>
              <option>Technology</option>
              <option>Infrastructure</option>
            </select>
          </div>
        </div>
        <div className="solution-board neo reveal" aria-live="polite">
          <div>
            <div className="section-kicker">Recommended starting point</div>
            <h3 id="solutionTitle">{data.title}</h3>
            <p id="solutionText">{data.text}</p>
            <Link href="/contact-us" className="primary-button" style={{ display: "inline-block", marginTop: "20px" }}>
              Talk Through This →
            </Link>
          </div>
          <div className="solution-stack" id="solutionStack">
            {data.items.map((item, i) => (
              <div className="stack-item" key={item}>
                <strong>{item}</strong>
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
