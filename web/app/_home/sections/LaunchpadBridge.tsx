"use client";

import { useState } from "react";

const options = [
  {
    key: "resume",
    option: "Improve my resume",
    label: "A stronger first impression",
    title: "Make your experience work harder.",
    copy: "Present your skills, experience and achievements with a clearer, more professional resume.",
    cta: "Explore resume services",
    url: "https://launchpad.origennt.com/",
  },
  {
    key: "career",
    option: "Find career direction",
    label: "Direction before the next step",
    title: "Get clearer on where you are going.",
    copy: "Explore career guidance to help connect your strengths, interests and next professional move.",
    cta: "Explore career guidance",
    url: "https://launchpad.origennt.com/",
  },
  {
    key: "interview",
    option: "Prepare for interviews",
    label: "Prepare with purpose",
    title: "Walk into your next interview ready.",
    copy: "Build confidence in how you communicate your experience, answer questions and demonstrate your value.",
    cta: "Explore interview preparation",
    url: "https://launchpad.origennt.com/",
  },
  {
    key: "profile",
    option: "Strengthen my profile",
    label: "Make your value visible",
    title: "Build a profile that represents you.",
    copy: "Present a consistent professional story across your career profile and the channels where opportunities begin.",
    cta: "Explore profile services",
    url: "https://launchpad.origennt.com/",
  },
] as const;

// INTERACTIVE LAUNCHPAD CAREER SERVICES BRIDGE — pathway buttons re-word the result card
export default function LaunchpadBridge() {
  const [selected, setSelected] = useState(0);
  // Before the first click the button keeps its generic label, as on the old page.
  const [touched, setTouched] = useState(false);
  const item = options[selected];

  return (
    <section className="launchpad-bridge" id="launchpad-career-bridge" aria-labelledby="launchpad-bridge-title">
      <div className="container launchpad-bridge-inner">
        <div className="launchpad-bridge-copy">
          <div className="lp-eyebrow">LAUNCHPAD · A unit of ORIGENNT</div>
          <h2 id="launchpad-bridge-title">
            Your next move.
            <br />
            <em>Built with direction.</em>
          </h2>
          <p className="lp-intro">
            Career progress needs more than a one-time document. LAUNCHPAD brings practical career services together to
            help people clarify their direction, communicate their value and prepare for the next opportunity.
          </p>
          <div className="lp-proofline">
            <span>{"Resume & Profile"}</span>
            <span>Career Direction</span>
            <span>Interview Readiness</span>
          </div>
        </div>
        <div className="lp-pathfinder" aria-label="Interactive career pathway selector">
          <div className="lp-pathfinder-top">
            <strong>Find your starting point</strong>
            <span>Quick pathway</span>
          </div>
          <p className="lp-pathfinder-question">What would you like help with right now?</p>
          <div className="lp-path-options" role="group" aria-label="Choose your career goal">
            {options.map((o, i) => (
              <button
                key={o.key}
                type="button"
                className="lp-path-option"
                data-lp-path={o.key}
                aria-pressed={i === selected}
                onClick={() => {
                  setSelected(i);
                  setTouched(true);
                }}
              >
                <span>{o.option}</span>
                <span className="lp-option-icon">↗</span>
              </button>
            ))}
          </div>
          <div className="lp-path-result" aria-live="polite" aria-atomic="true">
            <small id="lp-result-label">{item.label}</small>
            <h3 id="lp-result-title">{item.title}</h3>
            <p id="lp-result-copy">{item.copy}</p>
            <a
              className="lp-launch-button"
              id="lp-result-link"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{touched ? item.cta : "Explore LAUNCHPAD services"}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="lp-pathfinder-note">
            Your selection personalises this panel. Continue to LAUNCHPAD to explore available services.
          </p>
        </div>
      </div>
    </section>
  );
}
