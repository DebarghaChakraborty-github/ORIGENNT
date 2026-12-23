"use client";

import { saveSubmission } from "@/lib/forms/save";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

const REQUIRED = ["fname", "fphone", "femail", "fcollege", "fcity", "fcourse", "fwhy"] as const;
const SUBMIT_LABEL = "Submit My Application →";

/** Port of the old inline submitForm(): validation, fake 1.5s submit, success panel, WhatsApp hand-off. */
export default function CampusForm() {
  const [btnText, setBtnText] = useState(SUBMIT_LABEL);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  // Border colours / outline are only set by the old script after the first submit attempt.
  const [fieldState, setFieldState] = useState<Record<string, boolean> | null>(null);
  const [termsBad, setTermsBad] = useState<boolean | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const fieldStyle = (id: string): CSSProperties | undefined =>
    fieldState ? { borderColor: fieldState[id] ? "var(--red)" : "rgba(255,255,255,.1)" } : undefined;
  const termsStyle: CSSProperties | undefined =
    termsBad === null ? undefined : { outline: termsBad ? "2px solid var(--red)" : "none" };

  function submitForm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const els = e.currentTarget.elements;
    const get = (id: string) => els.namedItem(id) as HTMLInputElement;

    // Basic validation
    let valid = true;
    const bad: Record<string, boolean> = {};
    REQUIRED.forEach((id) => {
      if (!get(id).value.trim()) {
        bad[id] = true;
        valid = false;
      } else bad[id] = false;
    });
    setFieldState(bad);
    const termsOk = get("fterms").checked;
    setTermsBad(!termsOk);
    if (!termsOk) valid = false;

    if (!valid) {
      setBtnText("Please fill all required fields");
      timers.current.push(window.setTimeout(() => setBtnText(SUBMIT_LABEL), 2500));
      return;
    }

    // Loading state
    setBusy(true);
    setBtnText("Submitting...");

    // Collect data
    const data = {
      name: get("fname").value,
      phone: get("fphone").value,
      email: get("femail").value,
      college: get("fcollege").value,
      city: get("fcity").value,
      course: get("fcourse").value,
      network: get("fnetwork").value,
      services: get("fservices").value,
      why: get("fwhy").value,
    };

    saveSubmission("campus-ambassador", data);
    // Build WhatsApp message as fallback delivery
    const waMsg = encodeURIComponent(
      `🎯 *New Campus Ambassador Application*\n\n` +
        `*Name:* ${data.name}\n` +
        `*Phone:* ${data.phone}\n` +
        `*Email:* ${data.email}\n` +
        `*College:* ${data.college}, ${data.city}\n` +
        `*Course:* ${data.course}\n` +
        `*Network Size:* ${data.network || "Not specified"}\n` +
        `*Focus Area:* ${data.services || "Not specified"}\n` +
        `*Why Ambassador:* ${data.why}\n\n` +
        `Submitted: ${new Date().toLocaleString("en-IN")}`,
    );

    // Simulate processing (1.5s) then show success
    timers.current.push(
      window.setTimeout(() => {
        setDone(true);
        // Open WhatsApp with application data after small delay
        timers.current.push(
          window.setTimeout(() => {
            window.open(`https://wa.me/919861168291?text=${waMsg}`, "_blank");
          }, 800),
        );
      }, 1500),
    );
  }

  return (
    <>
      {/* FORM */}
      <div className="form-body" id="formBody" style={done ? { display: "none" } : undefined}>
        <form id="ambassadorForm" onSubmit={submitForm} noValidate>
          <div className="fg-row">
            <div className="fg">
              <label>Full Name *</label>{" "}
              <input
                className="fi"
                type="text"
                id="fname"
                style={fieldStyle("fname")}
                placeholder="Priya Sharma"
                required
              />
            </div>
            <div className="fg">
              <label>WhatsApp Number *</label>{" "}
              <input
                className="fi"
                type="tel"
                id="fphone"
                style={fieldStyle("fphone")}
                placeholder="+91 98765 43210"
                required
              />
            </div>
          </div>
          <div className="fg">
            <label>Email Address *</label>{" "}
            <input
              className="fi"
              type="email"
              id="femail"
              style={fieldStyle("femail")}
              placeholder="your@email.com"
              required
            />
          </div>
          <div className="fg-row">
            <div className="fg">
              <label>College / University *</label>{" "}
              <input
                className="fi"
                type="text"
                id="fcollege"
                style={fieldStyle("fcollege")}
                placeholder="KIIT University"
                required
              />
            </div>
            <div className="fg">
              <label>City *</label>{" "}
              <input
                className="fi"
                type="text"
                id="fcity"
                style={fieldStyle("fcity")}
                placeholder="Bhubaneswar"
                required
              />
            </div>
          </div>
          <div className="fg-row">
            <div className="fg">
              <label>{"Course & Year *"}</label>{" "}
              <input
                className="fi"
                type="text"
                id="fcourse"
                style={fieldStyle("fcourse")}
                placeholder="B.Tech CSE — 3rd Year"
                required
              />
            </div>
            <div className="fg">
              <label>Campus Network Size</label>{" "}
              <select className="fs-el" id="fnetwork">
                <option value="">Approx. reach</option>
                <option value="50-100">50–100 students</option>
                <option value="100-300">100–300 students</option>
                <option value="300-500">300–500 students</option>
                <option value="500+">500+ students</option>
              </select>
            </div>
          </div>
          <div className="fg">
            <label>Primary Service You Will Focus On</label>{" "}
            <select className="fs-el" id="fservices">
              <option value="">Select focus area</option>
              <option value="internship">Internship Programs (Basic / Advanced / LT)</option>
              <option value="resume">{"Resume & LinkedIn Services"}</option>
              <option value="interview">Interview Coaching Sessions</option>
              <option value="counselling">Career Counselling</option>
              <option value="all">All of the above — full portfolio</option>
            </select>
          </div>
          <div className="fg">
            <label>Why Do You Want to Be an ORIGENNT Ambassador? *</label>{" "}
            <textarea
              className="ft-el"
              id="fwhy"
              style={fieldStyle("fwhy")}
              placeholder="Tell us in 2–3 honest lines. Avoid generic answers."
              required
            />
          </div>
          <div className="ck-row">
            <input type="checkbox" id="fterms" style={termsStyle} required />{" "}
            <label htmlFor="fterms">
              I confirm I will submit only genuine leads, represent ORIGENNT honestly, and maintain professional
              conduct. I understand that fake or spam leads will result in immediate removal and forfeiture of earnings.
            </label>
          </div>
          <button type="submit" className="submit-btn" id="submitBtn" disabled={busy}>
            <span id="btnText">{btnText}</span>
          </button>
          <div className="form-note">Free to apply · No payment required · Response within 24–48 hours</div>
          <div className="form-divider">or reach us directly via</div>
          <a
            href="https://wa.me/919861168291?text=Hi%20ORIGENNT%21%20I%20want%20to%20apply%20for%20the%20Campus%20Ambassador%20Program.%20My%20name%20is%20_%20and%20I%20study%20at%20_."
            target="_blank"
            className="wa-btn"
          >
            <span className="wa-ic">💬</span>
            Apply via WhatsApp{" "}
          </a>
        </form>
      </div>
      {/* SUCCESS STATE */}
      <div className="form-success" id="formSuccess" style={done ? { display: "block" } : undefined}>
        <div className="fs-ic">🎯</div>
        <div className="fs-t">Application Received!</div>
        <div className="fs-d">
          We've got your details. Our team will reach you on{" "}
          <strong style={{ color: "var(--gold)" }}>WhatsApp or email within 24–48 hours</strong> to schedule your
          screening call.
          <br />
          <br />
          In the meantime — spread the word about ORIGENNT at your campus. Head start counts.
        </div>
        <div className="fs-actions">
          <a
            href="https://wa.me/919861168291?text=Hi%20ORIGENNT%21%20I%20just%20submitted%20my%20Campus%20Ambassador%20application.%20Looking%20forward%20to%20the%20screening%20call%21"
            target="_blank"
            className="fs-wa"
          >
            <span>💬</span> Message Us on WhatsApp{" "}
          </a>{" "}
          <a href="/" className="fs-more">
            Explore ORIGENNT's full services →
          </a>
        </div>
      </div>
    </>
  );
}
