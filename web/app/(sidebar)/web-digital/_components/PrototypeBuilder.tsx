"use client";

import { useEffect, useRef, useState } from "react";
import { useDigital } from "./DigitalProvider";
import { buildPrototypeHtml, type BuilderState } from "./prototype";

/*
 * Website prototype builder (#website-builder .builder-engine): selectOption / toggleSection / nextPanel /
 * setDevice / buildPrototype from the old inline script, with React state. The generated preview HTML is the
 * old template string (prototype.ts), rendered into #protoCanvas / #protoLegend.
 */

const NEXT_LABELS: Record<number, string> = {
  1: "Continue to Visual Style →",
  2: "Continue to Colour Palette →",
  3: "Choose Sections →",
};

export default function PrototypeBuilder() {
  const { openEnquiry } = useDigital();
  const [state, setState] = useState<BuilderState>({
    biztype: null,
    style: null,
    palette: null,
    sections: ["hero", "about", "services", "contact"],
  });
  const [enabled, setEnabled] = useState<Record<number, boolean>>({});
  const [panel, setPanel] = useState(1);
  const [device, setDevice] = useState("desktop");
  const [proto, setProto] = useState({ html: "", legend: "" });
  const [scrollTick, setScrollTick] = useState(0);
  const mounted = useRef(false);

  // nextPanel(): …scrollIntoView({ behavior: 'smooth', block: 'nearest' }) after the panel switch
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    document.getElementById("panel" + panel)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [panel, scrollTick]);

  const nextPanel = (num: number) => {
    setPanel(num);
    setScrollTick((t) => t + 1);
  };
  const stepClass = (i: number) => `bs-step${i < panel ? " done" : ""}${i === panel ? " active" : ""}`;

  const selectOption = (key: "biztype" | "style" | "palette", val: string) => {
    setState((s) => ({ ...s, [key]: val }));
    const n = { biztype: 1, style: 2, palette: 3 }[key];
    setEnabled((e) => ({ ...e, [n]: true }));
  };

  const toggleSection = (val: string) => {
    setState((s) => ({
      ...s,
      sections: s.sections.includes(val) ? s.sections.filter((x) => x !== val) : [...s.sections, val],
    }));
  };

  const buildPrototype = () => {
    nextPanel(5);
    setProto(buildPrototypeHtml(state));
  };

  return (
    <div className="builder-engine">
      {/* Step controls */}
      <div className="builder-steps">
        <div className={stepClass(1)} id="step1">
          <div className="bss-num">01</div>
          <div className="bss-label">Business Type</div>
        </div>
        <div className="bs-sep"></div>
        <div className={stepClass(2)} id="step2">
          <div className="bss-num">02</div>
          <div className="bss-label">Visual Style</div>
        </div>
        <div className="bs-sep"></div>
        <div className={stepClass(3)} id="step3">
          <div className="bss-num">03</div>
          <div className="bss-label">Colour Palette</div>
        </div>
        <div className="bs-sep"></div>
        <div className={stepClass(4)} id="step4">
          <div className="bss-num">04</div>
          <div className="bss-label">Sections</div>
        </div>
        <div className="bs-sep"></div>
        <div className={stepClass(5)} id="step5">
          <div className="bss-num">05</div>
          <div className="bss-label">Preview</div>
        </div>
      </div>
      <div className="builder-panels">
        {/* PANEL 1: Business Type */}
        <div className={`builder-panel${panel === 1 ? " active" : ""}`} id="panel1">
          <div className="bp-title">What type of business are you?</div>
          <div className="bp-grid cols3">
            <button
              className={`bp-option${state.biztype === "corporate" ? " selected" : ""}`}
              data-key="biztype"
              data-val="corporate"
              onClick={() => selectOption("biztype", "corporate")}
            >
              <div className="bpo-icon">🏢</div>
              <div className="bpo-name">Corporate / B2B</div>
              <div className="bpo-desc">Consultancy, services, professional firm</div>
            </button>{" "}
            <button
              className={`bp-option${state.biztype === "ecommerce" ? " selected" : ""}`}
              data-key="biztype"
              data-val="ecommerce"
              onClick={() => selectOption("biztype", "ecommerce")}
            >
              <div className="bpo-icon">🛍</div>
              <div className="bpo-name">E-Commerce / Retail</div>
              <div className="bpo-desc">Products, online store, marketplace</div>
            </button>{" "}
            <button
              className={`bp-option${state.biztype === "hospitality" ? " selected" : ""}`}
              data-key="biztype"
              data-val="hospitality"
              onClick={() => selectOption("biztype", "hospitality")}
            >
              <div className="bpo-icon">🍽</div>
              <div className="bpo-name">Hospitality / Food</div>
              <div className="bpo-desc">Restaurant, hotel, café, events</div>
            </button>{" "}
            <button
              className={`bp-option${state.biztype === "healthcare" ? " selected" : ""}`}
              data-key="biztype"
              data-val="healthcare"
              onClick={() => selectOption("biztype", "healthcare")}
            >
              <div className="bpo-icon">🏥</div>
              <div className="bpo-name">Healthcare / Wellness</div>
              <div className="bpo-desc">Clinic, pharmacy, wellness centre</div>
            </button>{" "}
            <button
              className={`bp-option${state.biztype === "saas" ? " selected" : ""}`}
              data-key="biztype"
              data-val="saas"
              onClick={() => selectOption("biztype", "saas")}
            >
              <div className="bpo-icon">💻</div>
              <div className="bpo-name">Tech / SaaS / App</div>
              <div className="bpo-desc">Software product, startup, platform</div>
            </button>{" "}
            <button
              className={`bp-option${state.biztype === "luxury" ? " selected" : ""}`}
              data-key="biztype"
              data-val="luxury"
              onClick={() => selectOption("biztype", "luxury")}
            >
              <div className="bpo-icon">💎</div>
              <div className="bpo-name">Luxury / Premium Brand</div>
              <div className="bpo-desc">Fashion, jewellery, premium goods</div>
            </button>
          </div>
          <div className="bp-nav">
            <button className="bp-next" onClick={() => nextPanel(2)} disabled={!enabled[1]} id="next1">
              {enabled[1] ? NEXT_LABELS[1] : "Choose Business Type to Continue →"}
            </button>
          </div>
        </div>
        {/* PANEL 2: Visual Style */}
        <div className={`builder-panel${panel === 2 ? " active" : ""}`} id="panel2">
          <div className="bp-title">What visual style fits your brand?</div>
          <div className="bp-grid cols2">
            <button
              className={`bp-option style-opt${state.style === "minimal" ? " selected" : ""}`}
              data-key="style"
              data-val="minimal"
              onClick={() => selectOption("style", "minimal")}
            >
              <div className="bpo-preview minimal-prev">
                <div className="prev-bar"></div>
                <div className="prev-h"></div>
                <div className="prev-p"></div>
                <div className="prev-p short"></div>
              </div>
              <div className="bpo-name">{"Minimal & Clean"}</div>
              <div className="bpo-desc">White space, refined typography, understated luxury</div>
            </button>{" "}
            <button
              className={`bp-option style-opt${state.style === "bold" ? " selected" : ""}`}
              data-key="style"
              data-val="bold"
              onClick={() => selectOption("style", "bold")}
            >
              <div className="bpo-preview bold-prev">
                <div className="prev-hero-dark"></div>
                <div className="prev-h white"></div>
                <div className="prev-cta"></div>
              </div>
              <div className="bpo-name">{"Bold & Dramatic"}</div>
              <div className="bpo-desc">Dark themes, large typography, strong visual impact</div>
            </button>{" "}
            <button
              className={`bp-option style-opt${state.style === "modern" ? " selected" : ""}`}
              data-key="style"
              data-val="modern"
              onClick={() => selectOption("style", "modern")}
            >
              <div className="bpo-preview modern-prev">
                <div className="prev-grid">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>
              <div className="bpo-name">{"Modern & Grid-Based"}</div>
              <div className="bpo-desc">{"Card layouts, structured grids, professional & current"}</div>
            </button>{" "}
            <button
              className={`bp-option style-opt${state.style === "editorial" ? " selected" : ""}`}
              data-key="style"
              data-val="editorial"
              onClick={() => selectOption("style", "editorial")}
            >
              <div className="bpo-preview editorial-prev">
                <div className="prev-serif-h"></div>
                <div className="prev-italic"></div>
                <div className="prev-rule"></div>
              </div>
              <div className="bpo-name">Editorial / Magazine</div>
              <div className="bpo-desc">Serif typography, organic layout, storytelling-first</div>
            </button>
          </div>
          <div className="bp-nav">
            <button className="bp-back" onClick={() => nextPanel(1)}>
              ← Back
            </button>
            <button className="bp-next" onClick={() => nextPanel(3)} disabled={!enabled[2]} id="next2">
              {enabled[2] ? NEXT_LABELS[2] : "Choose Style to Continue →"}
            </button>
          </div>
        </div>
        {/* PANEL 3: Colour Palette */}
        <div className={`builder-panel${panel === 3 ? " active" : ""}`} id="panel3">
          <div className="bp-title">Which colour palette speaks to your brand?</div>
          <div className="bp-grid cols3" style={{ gap: "16px" }}>
            <button
              className={`bp-option palette-opt${state.palette === "crimson" ? " selected" : ""}`}
              data-key="palette"
              data-val="crimson"
              onClick={() => selectOption("palette", "crimson")}
            >
              <div className="palette-swatch">
                <div style={{ background: "#CC2229" }}></div>
                <div style={{ background: "#0d0d0d" }}></div>
                <div style={{ background: "#f7f6f4" }}></div>
              </div>
              <div className="bpo-name">{"Crimson & Black"}</div>
              <div className="bpo-desc">Bold, premium, authoritative</div>
            </button>{" "}
            <button
              className={`bp-option palette-opt${state.palette === "navy" ? " selected" : ""}`}
              data-key="palette"
              data-val="navy"
              onClick={() => selectOption("palette", "navy")}
            >
              <div className="palette-swatch">
                <div style={{ background: "#1a2744" }}></div>
                <div style={{ background: "#c9a84c" }}></div>
                <div style={{ background: "#ffffff" }}></div>
              </div>
              <div className="bpo-name">{"Navy & Gold"}</div>
              <div className="bpo-desc">Corporate trust, established, premium</div>
            </button>{" "}
            <button
              className={`bp-option palette-opt${state.palette === "teal" ? " selected" : ""}`}
              data-key="palette"
              data-val="teal"
              onClick={() => selectOption("palette", "teal")}
            >
              <div className="palette-swatch">
                <div style={{ background: "#0d6b5e" }}></div>
                <div style={{ background: "#ffffff" }}></div>
                <div style={{ background: "#f0faf8" }}></div>
              </div>
              <div className="bpo-name">{"Teal & White"}</div>
              <div className="bpo-desc">{"Fresh, modern, healthcare & wellness"}</div>
            </button>{" "}
            <button
              className={`bp-option palette-opt${state.palette === "midnight" ? " selected" : ""}`}
              data-key="palette"
              data-val="midnight"
              onClick={() => selectOption("palette", "midnight")}
            >
              <div className="palette-swatch">
                <div style={{ background: "#060818" }}></div>
                <div style={{ background: "#6366f1" }}></div>
                <div style={{ background: "#ffffff" }}></div>
              </div>
              <div className="bpo-name">{"Midnight & Indigo"}</div>
              <div className="bpo-desc">Tech, SaaS, futuristic</div>
            </button>{" "}
            <button
              className={`bp-option palette-opt${state.palette === "warm" ? " selected" : ""}`}
              data-key="palette"
              data-val="warm"
              onClick={() => selectOption("palette", "warm")}
            >
              <div className="palette-swatch">
                <div style={{ background: "#fdf6ee" }}></div>
                <div style={{ background: "#b5651d" }}></div>
                <div style={{ background: "#2d2d2d" }}></div>
              </div>
              <div className="bpo-name">{"Warm Ivory & Amber"}</div>
              <div className="bpo-desc">Hospitality, artisan, organic brands</div>
            </button>{" "}
            <button
              className={`bp-option palette-opt${state.palette === "mono" ? " selected" : ""}`}
              data-key="palette"
              data-val="mono"
              onClick={() => selectOption("palette", "mono")}
            >
              <div className="palette-swatch">
                <div style={{ background: "#ffffff" }}></div>
                <div style={{ background: "#1a1a1a" }}></div>
                <div style={{ background: "#888" }}></div>
              </div>
              <div className="bpo-name">Pure Monochrome</div>
              <div className="bpo-desc">Luxury, fashion, ultra minimal</div>
            </button>
          </div>
          <div className="bp-nav">
            <button className="bp-back" onClick={() => nextPanel(2)}>
              ← Back
            </button>
            <button className="bp-next" onClick={() => nextPanel(4)} disabled={!enabled[3]} id="next3">
              {enabled[3] ? NEXT_LABELS[3] : "Choose Palette to Continue →"}
            </button>
          </div>
        </div>
        {/* PANEL 4: Sections */}
        <div className={`builder-panel${panel === 4 ? " active" : ""}`} id="panel4">
          <div className="bp-title">Which sections do you need on your site?</div>
          <p style={{ fontSize: "12px", color: "var(--gt)", marginBottom: "20px" }}>
            Select all that apply. Your prototype will include these sections.
          </p>
          <div className="bp-grid cols3" style={{ gap: "12px" }}>
            <button
              className={`bp-option multi-opt${state.sections.includes("hero") ? " selected" : ""}`}
              data-key="sections"
              data-val="hero"
              onClick={() => toggleSection("hero")}
            >
              <div className="bpo-icon">🌟</div>
              <div className="bpo-name">Hero / Banner</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("about") ? " selected" : ""}`}
              data-key="sections"
              data-val="about"
              onClick={() => toggleSection("about")}
            >
              <div className="bpo-icon">👥</div>
              <div className="bpo-name">About / Story</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("services") ? " selected" : ""}`}
              data-key="sections"
              data-val="services"
              onClick={() => toggleSection("services")}
            >
              <div className="bpo-icon">⚙️</div>
              <div className="bpo-name">Services / Products</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("portfolio") ? " selected" : ""}`}
              data-key="sections"
              data-val="portfolio"
              onClick={() => toggleSection("portfolio")}
            >
              <div className="bpo-icon">🖼</div>
              <div className="bpo-name">Portfolio / Work</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("team") ? " selected" : ""}`}
              data-key="sections"
              data-val="team"
              onClick={() => toggleSection("team")}
            >
              <div className="bpo-icon">🧑‍💼</div>
              <div className="bpo-name">Team / Leadership</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("testimonials") ? " selected" : ""}`}
              data-key="sections"
              data-val="testimonials"
              onClick={() => toggleSection("testimonials")}
            >
              <div className="bpo-icon">💬</div>
              <div className="bpo-name">Testimonials</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("pricing") ? " selected" : ""}`}
              data-key="sections"
              data-val="pricing"
              onClick={() => toggleSection("pricing")}
            >
              <div className="bpo-icon">💰</div>
              <div className="bpo-name">Pricing / Packages</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("blog") ? " selected" : ""}`}
              data-key="sections"
              data-val="blog"
              onClick={() => toggleSection("blog")}
            >
              <div className="bpo-icon">📝</div>
              <div className="bpo-name">Blog / News</div>
              <div className="bpo-check">✓</div>
            </button>{" "}
            <button
              className={`bp-option multi-opt${state.sections.includes("contact") ? " selected" : ""}`}
              data-key="sections"
              data-val="contact"
              onClick={() => toggleSection("contact")}
            >
              <div className="bpo-icon">📬</div>
              <div className="bpo-name">Contact / CTA</div>
              <div className="bpo-check">✓</div>
            </button>
          </div>
          <div className="bp-nav">
            <button className="bp-back" onClick={() => nextPanel(3)}>
              ← Back
            </button>
            <button className="bp-next" onClick={buildPrototype}>
              Generate My Website Prototype →
            </button>
          </div>
        </div>
        {/* PANEL 5: Live Prototype Preview */}
        <div className={`builder-panel${panel === 5 ? " active" : ""}`} id="panel5">
          <div className="bp-title">Your Website Prototype</div>
          <div className="proto-device-toggle">
            <button className={`pdt-btn${device === "desktop" ? " active" : ""}`} onClick={() => setDevice("desktop")}>
              🖥 Desktop
            </button>{" "}
            <button className={`pdt-btn${device === "mobile" ? " active" : ""}`} onClick={() => setDevice("mobile")}>
              📱 Mobile
            </button>
          </div>
          <div className={`proto-frame-wrap${device === "mobile" ? " mobile-view" : ""}`} id="protoFrameWrap">
            <div className="proto-browser-bar">
              <div className="pbb-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="pbb-url">https://your-domain.com</div>
            </div>
            <div className="proto-canvas" id="protoCanvas" dangerouslySetInnerHTML={{ __html: proto.html }} />
          </div>
          <div className="proto-legend" id="protoLegend" dangerouslySetInnerHTML={{ __html: proto.legend }} />
          <div className="proto-cta-row">
            <button className="btn-red" onClick={openEnquiry}>
              I Love This — Let's Build It →
            </button>{" "}
            <button className="bp-back" onClick={() => nextPanel(1)} style={{ marginLeft: "12px" }}>
              Start Over
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
