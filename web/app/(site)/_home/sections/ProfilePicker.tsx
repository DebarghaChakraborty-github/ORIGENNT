"use client";

import { Fragment, useState } from "react";

const profiles = {
  leader: {
    icon: "◎",
    name: "Business Leader",
    role: "CEO, Founder, Director",
    title: "For business leaders: structure the business behind the ambition.",
    text: "Explore strategy, organisation, operations, workforce and execution as one connected system. ORIGENNT's role is to help structure how the business operates.",
    tags: ["Strategy", "Organisation", "Operations", "Execution"],
  },
  functional: {
    icon: "◌",
    name: "Functional Head",
    role: "Operations, HR, Finance, IT",
    title: "For functional heads: connect your function to the operating system.",
    text: "Map workflows, roles, systems and performance requirements so the function is not operating in isolation.",
    tags: ["Operations", "Workforce", "Systems", "Performance"],
  },
  growing: {
    icon: "↗",
    name: "Growing Business",
    role: "Startup, SME, Scale-up",
    title: "For growing businesses: build strong before you build big.",
    text: "Create the structures, processes and operating foundations needed for sustainable growth.",
    tags: ["Growth", "Structure", "Process", "Scale"],
  },
  enterprise: {
    icon: "▥",
    name: "Enterprise",
    role: "Large team, multi-location",
    title: "For enterprises: align complex systems around execution.",
    text: "Explore operating architecture, workforce systems, technology enablement and execution coordination across a larger organisation.",
    tags: ["Architecture", "Governance", "Technology", "Execution"],
  },
  partner: {
    icon: "◇",
    name: "Partner / Investor",
    role: "Collaboration opportunities",
    title: "For partners and investors: understand the operating opportunity.",
    text: "Use ORIGENNT's framework to explore business structure, implementation capability and areas for collaboration.",
    tags: ["Strategy", "Implementation", "Technology", "Collaboration"],
  },
  career: {
    icon: "○",
    name: "Career / Talent",
    role: "Jobs, internships, workforce",
    title: "For talent: understand where capability meets structured work.",
    text: "Explore ORIGENNT's workforce and business-system perspective before starting a conversation.",
    tags: ["Workforce", "Capability", "Careers", "Systems"],
  },
} as const;

type ProfileKey = keyof typeof profiles;

// WHO ARE YOU — profile cards re-word the "starting point" panel
export default function ProfilePicker() {
  const [active, setActive] = useState<ProfileKey>("leader");
  const current = profiles[active];

  return (
    <section className="section paper" id="profile">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Start here</div>
            <h2>Who are you?</h2>
            <p className="section-intro">
              {" "}
              Select the context closest to yours. The experience will reorganize the conversation around what matters
              most to you.{" "}
            </p>
          </div>
          <div style={{ fontFamily: "var(--serif)", fontSize: "25px", maxWidth: "330px", textAlign: "right" }}>
            {" "}
            Different goals.
            <br />
            <span style={{ color: "var(--red)" }}>A smarter conversation.</span>
          </div>
        </div>
        <div className="profile-grid" id="profileGrid">
          {(Object.keys(profiles) as ProfileKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`profile-card neo${key === active ? " active" : ""}`}
              data-profile={key}
              onClick={() => setActive(key)}
            >
              <span className="profile-icon">{profiles[key].icon}</span>{" "}
              <span>
                <h3>{profiles[key].name}</h3>
                <p>{profiles[key].role}</p>
              </span>
            </button>
          ))}
        </div>
        <div className="personalized neo reveal" id="profileResponse" aria-live="polite">
          <div>
            <div className="section-kicker">Your starting point</div>
            <h3 id="profileTitle">{current.title}</h3>
            <p id="profileText">{current.text}</p>
            <div className="tag-row" id="profileTags">
              {current.tags.map((tag, i) => (
                <Fragment key={tag + i}>
                  {i > 0 && " "}
                  <span className="tag">{tag}</span>
                </Fragment>
              ))}
            </div>
          </div>
          <a className="primary-button" href="#services">
            See What Fits →
          </a>
        </div>
      </div>
    </section>
  );
}
