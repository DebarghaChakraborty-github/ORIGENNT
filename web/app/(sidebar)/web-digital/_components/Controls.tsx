"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { fmtINR, useDigital } from "./DigitalProvider";

/* The old page's inline onclick="…" buttons and the service picker, wired to DigitalProvider. */

type ActProps = { a: string; className?: string; style?: React.CSSProperties; children: ReactNode };

const MAINT: Record<string, [string, string, string]> = {
  "maint:essential": ["Essential Maintenance (Monthly)", "₹3,999", "maint-essential"],
  "maint:growth": ["Growth Maintenance (Monthly)", "₹7,499", "maint-growth"],
};

/** <button> whose old onclick was one of the page actions (openEnquiry(), openBrochure(), …). */
export function Act({ a, className, style, children }: ActProps) {
  const d = useDigital();
  const onClick = () => {
    if (a === "enquiry") d.openEnquiry();
    else if (a === "brochure") d.openBrochure();
    else if (a === "payment") d.openPayment();
    else if (a === "mapLead") d.openMapLead("Your Location");
    else if (a.startsWith("scroll:")) document.getElementById(a.slice(7))?.scrollIntoView({ behavior: "smooth" });
    else if (MAINT[a]) {
      // toggleService(document.createElement('div'), …); openEnquiry()
      const [name, price, id] = MAINT[a];
      d.toggleService(name, price, id, false);
      d.openEnquiry();
    }
  };
  return (
    <button className={className} style={style} onClick={onClick}>
      {children}
    </button>
  );
}

/** .svc-card — onclick="toggleService(this, name, price, id)" */
export function ServiceCard({
  name,
  price,
  sid,
  children,
}: {
  name: string;
  price: string;
  sid: string;
  children: ReactNode;
}) {
  const d = useDigital();
  return (
    <div
      className={`svc-card${d.marked[sid] ? " selected" : ""}`}
      onClick={() => d.toggleService(name, price, sid, true)}
    >
      {children}
    </div>
  );
}

export function SvcToggle({ sid }: { sid: string }) {
  const d = useDigital();
  return <div className="svc-toggle">{d.marked[sid] ? "✓" : "+"}</div>;
}

const TABS: [string, string][] = [
  ["websites", "Websites"],
  ["ecommerce", "E-Commerce"],
  ["automation", "AI Automation"],
  ["addons", "Add-ons"],
];

export function ServTabs() {
  const d = useDigital();
  return (
    <div className="serv-tabs">
      {TABS.map(([name, label], i) => (
        <Fragment key={name}>
          {i > 0 && " "}
          <button className={`serv-tab${d.tab === name ? " active" : ""}`} onClick={() => d.switchTab(name)}>
            {label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}

export function ServPanel({ name, children }: { name: string; children: ReactNode }) {
  const d = useDigital();
  return (
    <div className={`serv-panel${d.tab === name ? " active" : ""}`} id={`tab-${name}`}>
      {children}
    </div>
  );
}

/** #orderSummary + #orderEmpty (updateOrderSummary()) */
export function OrderSummary() {
  const d = useDigital();
  const keys = Object.keys(d.selected);
  let total = 0;
  keys.forEach((k) => (total += d.selected[k]!.price));
  const gst = Math.round(total * 0.18);
  const has = keys.length > 0;
  return (
    <>
      <div className="order-summary" id="orderSummary" style={{ display: has ? "grid" : "none" }}>
        <div className="os-left">
          <div className="os-lbl">Your Selection</div>
          <div className="os-items" id="orderItems">
            {keys.map((k) => (
              <div className="os-item" key={k}>
                <span className="os-item-name">{d.selected[k]!.name}</span>
                <span className="os-item-price">{d.selected[k]!.priceStr}</span>
              </div>
            ))}
          </div>
          <div className="os-total-row">
            <div className="os-total-lbl">Total (ex-GST)</div>
            <div className="os-total-val" id="orderTotal">
              {has ? fmtINR(total) : "₹0"}
            </div>
          </div>
          <div className="os-gst" id="orderGst">
            {has ? `+ ${fmtINR(gst)} GST (18%) = ${fmtINR(total + gst)} total` : ""}
          </div>
        </div>
        <div className="os-right">
          <button className="os-book-btn" onClick={d.openPayment}>
            {"Pay & Book Project →"}
          </button>
          <button className="os-enq-btn" onClick={d.openEnquiry}>
            Send Enquiry Instead
          </button>
          <div className="os-note">
            50% advance secures your slot.
            <br />
            Operations begin post-payment.
          </div>
        </div>
      </div>
      <div id="orderEmpty" style={has ? { display: "none" } : undefined}>
        <div className="os-empty">Select any service card above to start your project order.</div>
      </div>
    </>
  );
}

const PF: [string, string][] = [
  ["all", "All"],
  ["corporate", "Corporate"],
  ["ecommerce", "E-Commerce"],
  ["saas", "SaaS / Apps"],
  ["luxury", "Luxury / Brand"],
];

/** Portfolio filter buttons (filterPortfolio); toggles `hidden` on the server-rendered .pf-card elements. */
export function PortfolioFilters() {
  const [cat, setCat] = useState("all");
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".pf-card").forEach((card) => {
      if (cat === "all" || card.dataset.cat === cat) card.classList.remove("hidden");
      else card.classList.add("hidden");
    });
  }, [cat]);
  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "20px" }}>
      {PF.map(([c, label], i) => (
        <Fragment key={c}>
          {i > 0 && " "}
          <button className={`pf-filter${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>
            {label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
