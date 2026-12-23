"use client";

import { useState } from "react";

/*
 * #writeForm + #writeSuccess (was countChars / submitInsight). On submit the old page opened WhatsApp with the
 * submission text, hid the form and showed the success block. Same here.
 */
export default function WriteForm() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState("");
  const [content, setContent] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function submitInsight() {
    const n = name.trim();
    const r = role.trim();
    const em = email.trim();
    const t = title.trim();
    const c = content.trim();
    if (!n || !em || !t || !cat || c.length < 100) {
      alert("Please fill in all required fields. Your insight should be at least 100 characters.");
      return;
    }
    const msg = encodeURIComponent(
      `ORIGENNT Insights — Community Submission\n\nName: ${n}\nRole: ${r}\nEmail: ${em}\nTitle: ${t}\nCategory: ${cat}\n\nInsight:\n${c}`,
    );
    window.open("https://wa.me/919861168291?text=" + msg, "_blank");
    setSubmitted(true);
  }

  return (
    <>
      <div id="writeForm" style={submitted ? { display: "none" } : undefined}>
        <div className="wf-row">
          <div className="wf-field">
            <label className="wf-label">Your Name *</label>{" "}
            <input
              className="wf-input"
              type="text"
              id="wfName"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="wf-field">
            <label className="wf-label">Your Role / Organisation *</label>{" "}
            <input
              className="wf-input"
              type="text"
              id="wfRole"
              placeholder="e.g. Founder, ABC Pvt. Ltd."
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
        </div>
        <div className="wf-field">
          <label className="wf-label">Email Address *</label>{" "}
          <input
            className="wf-input"
            type="email"
            id="wfEmail"
            placeholder="we'll contact you before publishing"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="wf-field">
          <label className="wf-label">Insight Title *</label>{" "}
          <input
            className="wf-input"
            type="text"
            id="wfTitle"
            placeholder="What execution problem does this address?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="wf-field">
          <label className="wf-label">Execution Layer *</label>{" "}
          <select className="wf-select" id="wfCategory" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">Select the layer this insight addresses</option>
            <option value="workforce">Workforce Execution — Hiring, onboarding, retention, team systems</option>
            <option value="ops">Operational Systems — Process, delegation, SOPs, workflows</option>
            <option value="growth">Growth Execution — Revenue, scaling, performance measurement</option>
            <option value="framework">Framework / Cross-Layer — Spans all three layers</option>
          </select>
        </div>
        <div className="wf-field">
          <label className="wf-label">Your Insight *</label>{" "}
          <textarea
            className="wf-textarea"
            id="wfContent"
            placeholder="Describe the execution failure you've observed, the system responsible, and what a structural fix looks like. Minimum 200 words. Avoid generic advice — be specific about the structural cause."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="wf-char-count">
            <span id="charCount">{content.length}</span> / 2000 characters
          </div>
        </div>
        <div className="wf-field">
          <label className="wf-label">What makes this different from typical business advice?</label>{" "}
          <input
            className="wf-input"
            type="text"
            id="wfDiff"
            placeholder="One sentence — what's the structural insight here?"
          />
        </div>
        <button className="wf-btn" onClick={submitInsight}>
          Submit for Review →
        </button>
        <div className="wf-note">
          ORIGENNT reviews all submissions within 5 business days. We may edit for structure and format. You'll be
          credited by name. No payment — this is a community platform.
        </div>
      </div>
      <div className="wf-success" id="writeSuccess" style={submitted ? { display: "block" } : undefined}>
        <div className="wf-success-icon">✅</div>
        <div className="wf-success-h">Insight submitted.</div>
        <p className="wf-success-sub">
          Thank you. The ORIGENNT team reviews submissions within 5 business days. We&apos;ll email you before
          publishing. If your insight meets our structural standard, it will appear on this page — credited to you.
        </p>
        <div style={{ marginTop: "24px" }}>
          <a
            href="https://wa.me/919861168291"
            style={{
              display: "inline-block",
              background: "#25D366",
              color: "white",
              padding: "12px 28px",
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Follow up on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
