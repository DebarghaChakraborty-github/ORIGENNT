"use client";

import { Fragment, useState } from "react";
import { openRzp, RzpButton } from "./Rzp";

type Option = { value: string; name: string; label: string; price: string };

const PRACTICES: Option[] = [
  { value: "55000", name: "Business Strategy Advisory", label: "Business Strategy", price: "₹55K/mo" },
  { value: "60000", name: "Organisation Design", label: "Organisation Design", price: "₹60K/mo" },
  { value: "65000", name: "Business Transformation", label: "Transformation", price: "₹65K/mo" },
  { value: "45000", name: "Leadership Advisory", label: "Leadership Advisory", price: "₹45K/mo" },
];
const ADDONS: Option[] = [
  { value: "12000", name: "Attrition Deep Dive", label: "Attrition Deep Dive", price: "₹12K" },
  { value: "25000", name: "Compliance Audit", label: "Compliance Audit", price: "₹25K" },
  { value: "20000", name: "BI Dashboard Setup", label: "BI Dashboard Setup", price: "₹20K" },
  { value: "15000", name: "Manager Effectiveness", label: "Manager Effectiveness", price: "₹15K" },
];

const inr = (n: number) => n.toLocaleString("en-IN");

/**
 * Engagement Calculator (old recalc()/bookCalculated()). The first render is the state after the old
 * `recalc()` call on window load (same texts), then React state replaces the old DOM writes.
 */
export default function EngagementCalculator() {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [dur, setDur] = useState(6);

  const toggle = (value: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });

  const practiceInputs = PRACTICES.filter((p) => checked.has(p.value));
  const addonInputs = ADDONS.filter((a) => checked.has(a.value));
  const monthlyBase = practiceInputs.reduce((s, i) => s + parseInt(i.value), 0);
  const addonTotal = addonInputs.reduce((s, i) => s + parseInt(i.value), 0);
  const discount = practiceInputs.length >= 2 ? Math.round(monthlyBase * 0.1) : 0;
  const monthlyFinal = monthlyBase - discount;
  const total = monthlyFinal * dur + addonTotal;
  const durText = dur + " month" + (dur > 1 ? "s" : "");
  const showRoi = practiceInputs.length > 0 && dur >= 6;
  const annualisedSaving = monthlyFinal * 12;
  const roiMultiple = ((annualisedSaving * 2.4) / annualisedSaving).toFixed(1);

  function bookCalculated() {
    if (practiceInputs.length === 0) return;
    const names = practiceInputs.map((i) => i.name).join(" + ");
    openRzp(names + " (" + dur + "-month engagement)", monthlyFinal, "Custom engagement: " + names);
  }

  const toggleBox = (o: Option) => (
    <label className="calc-toggle">
      <input
        type="checkbox"
        value={o.value}
        data-name={o.name}
        checked={checked.has(o.value)}
        onChange={() => toggle(o.value)}
      />{" "}
      <span className="ct-box">
        <span className="ct-check">✓</span>
        <span className="ct-name">{o.label}</span>
        <span className="ct-price">{o.price}</span>
      </span>
    </label>
  );

  const grid = (options: Option[]) => (
    <div className="calc-toggle-grid">
      {options.map((o, i) => (
        <Fragment key={o.value}>
          {i > 0 && " "}
          {toggleBox(o)}
        </Fragment>
      ))}
    </div>
  );

  return (
    <div className="calc-inner">
      <div className="calc-left">
        <div className="chip w">Engagement Calculator</div>
        <h2 className="D W">
          Build your consulting
          <br />
          engagement — <em>live.</em>
        </h2>
        <p className="body-t w" style={{ marginTop: "14px" }}>
          Select your practices, duration, and add-ons. The price updates in real time. All prices exclude 18% GST.
          Discovery Call is always free.
        </p>
        <div className="calc-fields">
          <div className="calc-field-group">
            <div className="cfg-label">Select Consulting Practices</div>
            {grid(PRACTICES)}
          </div>
          <div className="calc-field-group">
            <div className="cfg-label">Engagement Duration</div>
            <div className="calc-slider-wrap">
              <input
                type="range"
                min="3"
                max="18"
                value={dur}
                step="1"
                id="durationSlider"
                className="calc-slider"
                onChange={(e) => setDur(parseInt(e.target.value))}
              />
              <div className="calc-slider-labels">
                <span>3 months</span>
                <span id="durationVal">{durText}</span>
                <span>18 months</span>
              </div>
            </div>
          </div>
          <div className="calc-field-group">
            <div className="cfg-label">Add-On Services (one-time)</div>
            {grid(ADDONS)}
          </div>
          <div className="calc-field-group">
            <div className="cfg-label">Multi-Practice Discount</div>
            <div className="cfg-note" id="discountNote">
              {practiceInputs.length >= 2
                ? "✓ 10% multi-practice bundle discount applied — saving ₹" + inr(discount) + " per month."
                : "Select 2+ practices to unlock a 10% bundled discount."}
            </div>
          </div>
        </div>
      </div>
      <div className="calc-right">
        <div className="calc-summary" id="calcSummary">
          <div className="cs-head">Engagement Summary</div>
          <div className="cs-section">
            <div className="cs-s-lbl">Selected Practices</div>
            <div id="csPractices" className="cs-practices-empty">
              {practiceInputs.length === 0 ? (
                <span className="cs-practices-empty">No practices selected yet.</span>
              ) : (
                practiceInputs.map((i) => (
                  <div className="cs-practice-item" key={i.value}>
                    <span>{i.name}</span>
                    <span>₹{inr(parseInt(i.value))}/mo</span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="cs-section">
            <div className="cs-s-lbl">Add-Ons</div>
            <div id="csAddons" className="cs-practices-empty">
              {addonInputs.length === 0 ? (
                <span className="cs-practices-empty">None selected.</span>
              ) : (
                addonInputs.map((i) => (
                  <div className="cs-addon-item" key={i.value}>
                    <span>{i.name}</span>
                    <span>₹{inr(parseInt(i.value))}</span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="cs-section">
            <div className="cs-s-lbl">Duration</div>
            <div className="cs-duration-val" id="csDuration">
              {durText}
            </div>
          </div>
          <div className="cs-divider"></div>
          <div className="cs-row">
            <span className="cs-r-lbl">Monthly Retainer</span>
            <span className="cs-r-val" id="csMonthly">
              {"₹" + inr(monthlyBase)}
            </span>
          </div>
          <div className="cs-row" id="csDiscountRow" style={{ display: discount > 0 ? "flex" : "none" }}>
            <span className="cs-r-lbl" style={{ color: "var(--teal)" }}>
              Bundle Discount (10%)
            </span>
            <span className="cs-r-val" style={{ color: "var(--teal)" }} id="csDiscount">
              {discount > 0 ? "−₹" + inr(discount) : "−₹0"}
            </span>
          </div>
          <div className="cs-row">
            <span className="cs-r-lbl">Add-On Services</span>
            <span className="cs-r-val" id="csAddonTotal">
              {"₹" + inr(addonTotal)}
            </span>
          </div>
          <div className="cs-divider"></div>
          <div className="cs-row total">
            <span className="cs-r-lbl">Total Engagement Cost</span>
            <span className="cs-r-val" id="csTotal">
              {"₹" + inr(total)}
            </span>
          </div>
          <div className="cs-gst">+ 18% GST applicable · Payment via Razorpay</div>
          <div className="cs-roi-box" id="csRoi" style={{ display: showRoi ? "block" : "none" }}>
            <div className="croi-lbl">Estimated ROI at 6 months</div>
            <div className="croi-val" id="csRoiVal">
              {showRoi ? "~" + roiMultiple + "× revenue lift potential" : "—"}
            </div>
            <div className="croi-note">
              Based on 2.4× avg. revenue lift across comparable engagements. Not a guarantee.
            </div>
          </div>
          <button
            className="cs-book-btn"
            id="csBookBtn"
            onClick={bookCalculated}
            disabled={practiceInputs.length === 0}
          >
            {practiceInputs.length === 0
              ? "Select at least one practice →"
              : "Book This Engagement (₹" + inr(monthlyFinal) + "/mo) →"}
          </button>
          <div style={{ textAlign: "center", marginTop: "10px" }}>
            <RzpButton
              className="btn-ghost-dark"
              name="Management Consulting — Discovery Call"
              amount={0}
              desc="Complimentary discovery session."
            >
              Or book a free Discovery Call
            </RzpButton>
          </div>
        </div>
      </div>
    </div>
  );
}
