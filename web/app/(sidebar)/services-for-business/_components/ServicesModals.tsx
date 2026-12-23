"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { openLegacyRazorpay } from "@/lib/legacy-razorpay";
import { brochureAmounts, brochureData, brochureNames, brochurePrices, type BrochureType } from "./brochureData";

/*
 * Old inline script: brochure modal (openBrochure/closeBrochure), add-on calculator (toggleAddon/payAddons)
 * and the Razorpay modal (openRzp/closeRzp/#rzpBtn). Buttons carry data attributes instead of inline onclick:
 *   data-rzp='[name, amtInt, desc]', data-brochure='workforce|operations|growth', data-scroll='models',
 *   data-pay-addons. The `.addon-item` tiles toggle via delegation (their old onclick="toggleAddon(this)").
 */

type Rzp = { name: string; amt: number; desc: string };

export default function ServicesModals() {
  const [brochure, setBrochure] = useState<BrochureType | null>(null);
  const [rzp, setRzp] = useState<Rzp | null>(null);
  const [rzpOpen, setRzpOpen] = useState(false);
  const companyRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const empRef = useRef<HTMLInputElement>(null);
  const statesRef = useRef<HTMLInputElement>(null);
  const challengeRef = useRef<HTMLInputElement>(null);
  const rzpRef = useRef<Rzp | null>(null);
  useEffect(() => {
    rzpRef.current = rzp;
  });

  const openRzp = useCallback((name: string, amt: number, desc: string) => {
    setRzp({ name, amt, desc });
    setRzpOpen(true);
    document.body.style.overflow = "hidden";
  }, []);
  const closeRzp = useCallback(() => {
    setRzpOpen(false);
    document.body.style.overflow = "";
  }, []);
  const closeBrochure = useCallback(() => {
    setBrochure(null);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    let addonTotal = 0;
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      const rz = t.closest("[data-rzp]");
      if (rz) {
        const [n, a, d] = JSON.parse(rz.getAttribute("data-rzp") ?? "[]") as [string, number, string];
        openRzp(n, a, d);
        return;
      }
      const br = t.closest("[data-brochure]");
      if (br) {
        setBrochure(br.getAttribute("data-brochure") as BrochureType);
        document.body.style.overflow = "hidden";
        return;
      }
      const sc = t.closest("[data-scroll]");
      if (sc) {
        document.getElementById(sc.getAttribute("data-scroll") ?? "")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (t.closest("[data-pay-addons]")) {
        if (addonTotal === 0) {
          alert("Please select at least one add-on service.");
          return;
        }
        const selected: string[] = [];
        document.querySelectorAll(".addon-item.selected").forEach((item) => {
          selected.push(item.querySelector(".addon-name")?.textContent ?? "");
        });
        openRzp(
          "ORIGENNT Add-Ons: " + selected.join(", "),
          addonTotal,
          "Selected add-on services: " + selected.join(", "),
        );
        return;
      }
      const ad = t.closest<HTMLElement>(".addon-item");
      if (ad) {
        ad.classList.toggle("selected");
        addonTotal = 0;
        document.querySelectorAll<HTMLElement>(".addon-item.selected").forEach((item) => {
          addonTotal += +(item.dataset.price ?? 0);
        });
        const disp = document.getElementById("addonTotalDisplay");
        if (disp) disp.textContent = addonTotal.toLocaleString("en-IN");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openRzp]);

  const submit = () => {
    const company = companyRef.current?.value.trim() ?? "";
    const name = nameRef.current?.value.trim() ?? "";
    const email = emailRef.current?.value.trim() ?? "";
    const phone = phoneRef.current?.value.trim() ?? "";
    if (!company || !name || !email || !phone) {
      alert("Please fill in all required fields.");
      return;
    }
    const cur = rzpRef.current;
    const emp = empRef.current?.value ?? "";
    const states = statesRef.current?.value ?? "";
    const challenge = challengeRef.current?.value ?? "";
    const amtPaise = (cur?.amt ?? 0) * 100;
    if (amtPaise > 0) {
      openLegacyRazorpay({
        amount: amtPaise,
        currency: "INR",
        name: "ORIGENNT Private Limited",
        description: cur?.name,
        image: "https://origennt.com/favicon.ico",
        handler: (response: { razorpay_payment_id: string }) => {
          closeRzp();
          alert(
            "✓ Payment successful!\nPayment ID: " +
              response.razorpay_payment_id +
              "\n\nYour ORIGENNT engagement begins within 48 hours. We will contact you at " +
              email +
              " with your engagement brief.",
          );
        },
        prefill: { name, email, contact: phone },
        notes: { company, employees: emp, states, challenge, service: cur?.name },
        theme: { color: "#CC2229" },
        modal: { ondismiss: () => {} },
      });
    } else {
      const msg = encodeURIComponent(
        "Hi ORIGENNT,\n\nBusiness Services Enquiry:\nService: " +
          cur?.name +
          "\nCompany: " +
          company +
          "\nContact: " +
          name +
          "\nEmail: " +
          email +
          "\nPhone: " +
          phone +
          "\nEmployees: " +
          emp +
          "\nStates: " +
          states +
          "\nChallenge: " +
          challenge,
      );
      window.open("https://wa.me/919861168291?text=" + msg, "_blank");
      closeRzp();
    }
  };

  const bd = brochure ? brochureData[brochure] : null;
  const amt = rzp?.amt ?? 0;

  return (
    <>
      {/* BROCHURE MODAL */}
      <div
        className={brochure ? "brochure-overlay open" : "brochure-overlay"}
        id="brochureOverlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeBrochure();
        }}
      >
        <div className="brochure-box">
          <button className="brochure-close" id="brochureClose" onClick={closeBrochure}>
            ×
          </button>
          <div className="brochure-header">
            <div className="brochure-tag" id="brochureTag">
              {bd ? bd.tag : "Brochure"}
            </div>
            <div className="brochure-h" id="brochureH">
              {bd ? bd.h : "Service Brochure"}
            </div>
            <div className="brochure-sub" id="brochureSub">
              {bd ? bd.sub : "ORIGENNT Private Limited · Bhubaneswar, Odisha"}
            </div>
          </div>
          <div className="brochure-body" id="brochureBody">
            {bd && brochure && (
              <>
                <div className="brochure-stat-row">
                  {bd.stats.map((st) => (
                    <div className="bsr" key={st.l}>
                      <div className="bsr-n">
                        {st.n}
                        <sub>{st.s}</sub>
                      </div>
                      <div className="bsr-l">{st.l}</div>
                    </div>
                  ))}
                </div>
                {bd.sections.map((sec) => (
                  <div key={sec.title} style={{ display: "contents" }}>
                    <div className="brochure-section-title">{sec.title}</div>
                    <div className="brochure-items">
                      {sec.items.map((item) => (
                        <div className="brochure-item" key={item}>
                          <div className="brochure-item-text">{item}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <button
                  className="brochure-cta"
                  onClick={() => {
                    closeBrochure();
                    openRzp(brochureNames[brochure], brochureAmounts[brochure], bd.sub);
                  }}
                >
                  Book This Model — {brochurePrices[brochure]} →
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* RAZORPAY MODAL */}
      <div
        className={rzpOpen ? "rzp-overlay open" : "rzp-overlay"}
        id="rzpOverlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeRzp();
        }}
      >
        <div className="rzp-box">
          <button className="rzp-close-btn" id="rzpClose" onClick={closeRzp}>
            ×
          </button>
          <div className="rzp-tag" id="rzpTag">
            ORIGENNT — Services for Businesses
          </div>
          <div className="rzp-modal-h" id="rzpH">
            {rzp ? rzp.name : "Start Your Engagement"}
          </div>
          <div className="rzp-modal-sub" id="rzpSub">
            {rzp && amt <= 0
              ? "Our team will scope and respond within 24 hours."
              : "Engagement begins within 48 hours of payment."}
          </div>
          <div className="rzp-modal-price" id="rzpPrice">
            {rzp ? (
              amt > 0 ? (
                <>
                  <sup>₹</sup>
                  {amt.toLocaleString("en-IN")}
                </>
              ) : (
                <span style={{ fontSize: "24px" }}>Custom</span>
              )
            ) : (
              <>
                <sup>₹</sup>Custom
              </>
            )}
          </div>
          <div className="rzp-modal-pdesc" id="rzpPDesc">
            {rzp ? rzp.desc : "GST invoice issued within 24 hours."}
          </div>
          <div className="rzp-fields">
            <input
              className="rzp-inp"
              id="rzpCompany"
              type="text"
              placeholder="Company / Organisation Name *"
              ref={companyRef}
            />
            <input className="rzp-inp" id="rzpName" type="text" placeholder="Your Name & Designation *" ref={nameRef} />
            <input className="rzp-inp" id="rzpEmail" type="email" placeholder="Email Address *" ref={emailRef} />
            <input className="rzp-inp" id="rzpPhone" type="tel" placeholder="Phone Number *" ref={phoneRef} />
            <input
              className="rzp-inp"
              id="rzpEmp"
              type="number"
              placeholder="Number of Employees"
              min="1"
              ref={empRef}
            />
            <input className="rzp-inp" id="rzpStates" type="text" placeholder="States of Operation" ref={statesRef} />
            <input
              className="rzp-inp"
              id="rzpChallenge"
              type="text"
              placeholder="Primary execution challenge (optional)"
              ref={challengeRef}
            />
          </div>
          <button className="rzp-submit" id="rzpBtn" onClick={submit}>
            {rzp && amt <= 0 ? "Submit Enquiry →" : "Proceed to Payment →"}
          </button>
          <div className="rzp-secure">
            🔒 Confidential · ORIGENNT Pvt. Ltd. · Companies Act 2013 · Powered by Razorpay
          </div>
        </div>
      </div>
    </>
  );
}
