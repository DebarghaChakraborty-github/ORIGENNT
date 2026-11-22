"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { THEMES, THEME_MAP, type Theme } from "../_data/themes";
import { HERO_STYLES, BG_ANIMS } from "../_data/options";
import { USD_INR_RATE } from "../_data/siteTemplates";
import { LOGO_SRC } from "../_data/logo";
import { StudioEngine, type FrameKey, type StudioState } from "./engine";
import { downloadPage, fetchLogoDataUrl, workOrderMailto } from "./exportPage";

/*
 * The whole #app of the old studio.html: toolbar, stage (preview frames) and the right panel.
 * Everything the old script built or toggled in the studio chrome is React state here; what happens inside
 * the preview frames is delegated to StudioEngine (see engine.ts).
 *
 * Several pieces of old behaviour are kept on purpose (they only changed at certain events), e.g. the chip
 * labels are set when Compare Mode is toggled, the active theme button follows `activePanel` even with
 * compare off, and a Hero Style click clears the highlight in the Background Animation row too.
 */

const INITIAL_STATE: StudioState = {
  device: "desktop",
  compare: false,
  animation: true,
  current: "dark-luxury",
  currentB: "apple",
  activePanel: "A",
  heroMode: "static",
  bgAnim: "none",
};

type Tab = "styles" | "info" | "colors" | "export";

type Ui = StudioState & {
  bgRowActive: boolean;
  activeThemeBtn: string;
  chipAText: string;
  chipBText: string;
  chipColors: FrameKey | null;
  colorRows: { key: string; nonce: number };
  tab: Tab;
  tabsTouched: boolean;
  toolbarHidden: boolean;
  showToolbarShown: boolean;
  panelHidden: boolean;
  stagePanelHidden: boolean;
  presenting: boolean;
  exitShown: boolean;
  hidePanelText: string;
};

const INITIAL_UI: Ui = {
  ...INITIAL_STATE,
  bgRowActive: true,
  activeThemeBtn: INITIAL_STATE.current,
  chipAText: "Preview",
  chipBText: "Compare",
  chipColors: null,
  colorRows: { key: INITIAL_STATE.current, nonce: 0 },
  tab: "styles",
  tabsTouched: false,
  toolbarHidden: false,
  showToolbarShown: false,
  panelHidden: false,
  stagePanelHidden: false,
  presenting: false,
  exitShown: false,
  hidePanelText: "Hide Panel",
};

/* ---- Convert "$12K–20K" style budget ranges into an INR-equivalent for Indian clients ---- */
function formatINRCompact(n: number) {
  if (n >= 10000000) return "₹" + (n / 10000000).toFixed(2).replace(/\.?0+$/, "") + "Cr";
  return "₹" + (n / 100000).toFixed(1).replace(/\.0$/, "") + "L";
}
function formatBudgetDual(str: string): ReactNode {
  const m = str.match(/\$(\d+(?:\.\d+)?)K\s*[–-]\s*(\d+(?:\.\d+)?)K/);
  if (!m) return str;
  const lo = parseFloat(m[1]),
    hi = parseFloat(m[2]);
  const loINR = lo * 1000 * USD_INR_RATE,
    hiINR = hi * 1000 * USD_INR_RATE;
  return (
    <>
      {str}
      <br />
      <span style={{ color: "#8a8f98", fontWeight: 500, fontSize: "10.5px" }}>
        {formatINRCompact(loINR)}–{formatINRCompact(hiINR)}
      </span>
    </>
  );
}
function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="info-row">
      <span>{label}</span>
      <b>{children}</b>
    </div>
  );
}
function ScoreBar({ n }: { n: number }) {
  return (
    <>
      {n}
      <span className="score-bar">
        <i style={{ width: `${n}%` }}></i>
      </span>
    </>
  );
}

const THEME_GROUPS: [string, Theme[]][] = (() => {
  const groups: Record<string, Theme[]> = {};
  THEMES.forEach((t) => {
    (groups[t.group] = groups[t.group] || []).push(t);
  });
  return Object.entries(groups);
})();

const inputStyle = {
  width: "100%",
  padding: "9px 10px",
  borderRadius: "7px",
  border: "1px solid rgba(255,255,255,.15)",
  background: "#17181c",
  color: "#fff",
  fontSize: "12.5px",
} as const;
const labelStyle = { display: "block", fontSize: "11.5px", color: "#8a8f98", marginBottom: "5px" } as const;

export default function StudioApp({ className }: { className: string }) {
  const S = useRef<StudioState>({ ...INITIAL_STATE });
  const engine = useRef<StudioEngine | null>(null);
  const frameA = useRef<HTMLDivElement>(null);
  const frameB = useRef<HTMLDivElement>(null);
  const woName = useRef<HTMLInputElement>(null);
  const woCompany = useRef<HTMLInputElement>(null);
  const woEmail = useRef<HTMLInputElement>(null);
  const woNotes = useRef<HTMLTextAreaElement>(null);
  const logoDataUrl = useRef<string | null>(null);
  const [ui, setUi] = useState<Ui>(INITIAL_UI);

  /** Copies the engine state into the render state and applies extra UI changes. */
  const commit = (patch: Partial<Ui> = {}) => setUi((u) => ({ ...u, ...S.current, ...patch }));

  /* ===== INIT ===== */
  useEffect(() => {
    const a = frameA.current,
      b = frameB.current;
    if (!a || !b) return;
    const eng = new StudioEngine(S.current);
    engine.current = eng;
    eng.applyTheme(a, S.current.current);
    /* syncScroll() */
    let scrollLock = false;
    a.onscroll = () => {
      if (scrollLock || !S.current.compare) return;
      scrollLock = true;
      b.scrollTop = a.scrollTop;
      scrollLock = false;
    };
    b.onscroll = () => {
      if (scrollLock || !S.current.compare) return;
      scrollLock = true;
      a.scrollTop = b.scrollTop;
      scrollLock = false;
    };
    let alive = true;
    fetchLogoDataUrl().then((url) => {
      if (alive) logoDataUrl.current = url;
    });
    return () => {
      alive = false;
      eng.destroy();
      engine.current = null;
    };
  }, []);

  const targetFrameEl = () => (S.current.compare && S.current.activePanel === "B" ? frameB.current : frameA.current);
  const rebuildColorRows = () => ({
    colorRows: {
      key: S.current.compare && S.current.activePanel === "B" ? S.current.currentB : S.current.current,
      nonce: ui.colorRows.nonce + 1,
    },
  });
  const btnKey = () => (S.current.activePanel === "B" ? S.current.currentB : S.current.current);

  function selectTheme(key: string) {
    const s = S.current;
    if (s.activePanel === "B" && s.compare) {
      s.currentB = key;
      if (frameB.current) engine.current?.applyTheme(frameB.current, key);
    } else {
      s.current = key;
      if (frameA.current) engine.current?.applyTheme(frameA.current, key);
    }
    commit({ activeThemeBtn: btnKey(), ...rebuildColorRows() });
  }

  function chooseHeroStyle(key: string) {
    S.current.heroMode = key;
    if (frameA.current) engine.current?.applyHeroMode(frameA.current);
    if (S.current.compare && frameB.current) engine.current?.applyHeroMode(frameB.current);
    commit({ bgRowActive: false });
  }

  function chooseBgAnim(key: string) {
    S.current.bgAnim = key;
    if (frameA.current) engine.current?.applyBgAnim(frameA.current, "A");
    if (S.current.compare && frameB.current) engine.current?.applyBgAnim(frameB.current, "B");
    commit({ bgRowActive: true });
  }

  function resetColors() {
    const s = S.current;
    const key = s.compare && s.activePanel === "B" ? s.currentB : s.current;
    const f = targetFrameEl();
    if (f) engine.current?.applyTheme(f, key);
    commit(rebuildColorRows());
  }

  function setDevice(device: string) {
    S.current.device = device;
    commit();
  }

  function toggleAnimation() {
    S.current.animation = !S.current.animation;
    engine.current?.setMotion(document);
    commit();
  }

  function toggleCompare() {
    const s = S.current;
    s.compare = !s.compare;
    if (s.compare && frameB.current) engine.current?.applyTheme(frameB.current, s.currentB);
    commit({
      chipAText: s.compare ? "Panel A · " + THEME_MAP[s.current].name : "Preview",
      chipBText: "Panel B · " + THEME_MAP[s.currentB].name,
    });
  }

  function chooseChip(panel: FrameKey) {
    if (!S.current.compare) return;
    S.current.activePanel = panel;
    /* highlightActivePanel() */
    commit({ chipColors: panel, activeThemeBtn: btnKey(), ...rebuildColorRows() });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  }

  function sendWorkOrder() {
    const site = targetFrameEl()?.querySelector<HTMLElement>(".site");
    if (!site) return;
    const clientInfo = {
      name: woName.current?.value ?? "",
      company: woCompany.current?.value ?? "",
      email: woEmail.current?.value ?? "",
      notes: woNotes.current?.value ?? "",
    };
    window.location.assign(workOrderMailto(S.current, site, clientInfo));
  }

  async function onDownload() {
    const site = targetFrameEl()?.querySelector<HTMLElement>(".site");
    if (!site) return;
    if (!logoDataUrl.current) logoDataUrl.current = await fetchLogoDataUrl();
    downloadPage(S.current, site, logoDataUrl.current);
  }

  const frameClass = "frame" + (ui.device !== "desktop" ? " dev-" + ui.device : "");
  const chipStyle = (k: FrameKey) =>
    ui.chipColors ? { color: ui.chipColors === k ? "#c9a24b" : "#8a8f98" } : undefined;
  const tabStyle = (k: Tab) =>
    ui.tabsTouched || k !== "styles" ? { display: ui.tab === k ? "block" : "none" } : undefined;
  const info = THEME_MAP[ui.current];
  const colorTheme = THEME_MAP[ui.colorRows.key];
  const colorFields: [string, string, string][] = [
    ["--accent", "Accent", colorTheme.colors.accent],
    ["--accent2", "Accent 2", colorTheme.colors.accent2 || colorTheme.colors.accent],
    ["--bg", "Background", colorTheme.colors.bg],
    ["--surface", "Surface", colorTheme.colors.surface],
    ["--text", "Text", colorTheme.colors.text],
  ];

  return (
    <div id="app" className={className}>
      {/* ===================== TOP TOOLBAR ===================== */}
      <div id="toolbar" className={ui.toolbarHidden ? "hidden" : undefined}>
        <div className="tb-group">
          <div className="tb-brand">
            <img src={LOGO_SRC} alt="ORIGENNT" id="tb-logo-img" /> ORIGENNT Experience Studio
          </div>
          <div className="tb-sep"></div>
          {(["desktop", "laptop", "tablet", "mobile"] as const).map((d, i) => (
            <Fragment key={d}>
              {i > 0 ? " " : null}
              <button
                className={"tb-btn dev-btn" + (ui.device === d ? " active" : "")}
                data-device={d}
                onClick={() => setDevice(d)}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            </Fragment>
          ))}
        </div>
        <div className="tb-group">
          <button className={"tb-btn" + (!ui.animation ? " active" : "")} id="animToggle" onClick={toggleAnimation}>
            Animation: {ui.animation ? "On" : "Off"}
          </button>{" "}
          <button className={"tb-btn" + (ui.compare ? " active" : "")} id="compareToggle" onClick={toggleCompare}>
            Compare Mode
          </button>
          <div className="tb-sep"></div>
          <button className="tb-btn" id="fullscreenBtn" onClick={toggleFullscreen}>
            Fullscreen
          </button>{" "}
          <button
            className="tb-btn"
            id="presentBtn"
            onClick={() =>
              commit({
                toolbarHidden: true,
                panelHidden: true,
                stagePanelHidden: true,
                presenting: true,
                exitShown: true,
              })
            }
          >
            Presentation Mode
          </button>{" "}
          <button
            className="tb-btn"
            id="hideToolbarBtn"
            onClick={() => commit({ toolbarHidden: true, showToolbarShown: true })}
          >
            Hide Toolbar
          </button>{" "}
          <button
            className="tb-btn"
            id="hidePanelBtn"
            onClick={() => {
              const hidden = !ui.panelHidden;
              commit({
                panelHidden: hidden,
                stagePanelHidden: hidden,
                hidePanelText: hidden ? "Show Panel" : "Hide Panel",
              });
            }}
          >
            {ui.hidePanelText}
          </button>
        </div>
      </div>
      <button
        id="showToolbarBtn"
        className={ui.showToolbarShown ? "show" : undefined}
        onClick={() => commit({ toolbarHidden: false, showToolbarShown: false })}
      >
        Show Toolbar ▾
      </button>
      {/* ===================== STAGE ===================== */}
      <div
        id="stage"
        className={
          [ui.stagePanelHidden ? "panel-hidden" : "", ui.presenting ? "presenting" : ""].filter(Boolean).join(" ") ||
          undefined
        }
      >
        <div className="frame-wrap" id="wrapA">
          <div className="device-chip" id="chipA" style={chipStyle("A")} onClick={() => chooseChip("A")}>
            {ui.chipAText}
          </div>
          <div className="frame-scale">
            <div className={frameClass} id="frameA" ref={frameA}></div>
          </div>
        </div>
        <div className="frame-wrap" id="wrapB" style={{ display: ui.compare ? "flex" : "none" }}>
          <div className="device-chip" id="chipB" style={chipStyle("B")} onClick={() => chooseChip("B")}>
            {ui.chipBText}
          </div>
          <div className="frame-scale">
            <div className={frameClass} id="frameB" ref={frameB}></div>
          </div>
        </div>
      </div>
      <button
        id="exitPresent"
        className={ui.exitShown ? "show" : undefined}
        onClick={() =>
          commit({
            toolbarHidden: false,
            panelHidden: false,
            stagePanelHidden: false,
            presenting: false,
            exitShown: false,
            showToolbarShown: false,
          })
        }
      >
        Exit presentation ✕
      </button>
      {/* ===================== RIGHT PANEL ===================== */}
      <div id="panel" className={ui.panelHidden ? "hidden" : undefined}>
        <div className="panel-tabs">
          {(
            [
              ["styles", "Style Studio"],
              ["info", "Theme Info"],
              ["colors", "Colors"],
              ["export", "Export"],
            ] as const
          ).map(([k, label], i) => (
            <Fragment key={k}>
              {i > 0 ? " " : null}
              <button
                className={"panel-tab" + (ui.tab === k ? " active" : "")}
                data-tab={k}
                onClick={() => commit({ tab: k, tabsTouched: true })}
              >
                {label}
              </button>
            </Fragment>
          ))}
        </div>
        <div className="panel-body compact" id="tab-styles" style={tabStyle("styles")}>
          <div className={"compare-toggle-row" + (ui.compare ? " show" : "")} id="compareBTheme">
            <span style={{ fontSize: "11.5px", color: "#cfd2d8" }}>
              Choosing theme for <b style={{ color: "#fff" }}>Panel B</b>
            </span>
          </div>
          <div className="group-title">Hero Style</div>
          <div className="hero-style-row" id="heroStyleRow">
            {HERO_STYLES.map((h) => (
              <button
                key={h.key}
                className={"hero-style-btn" + (h.key === ui.heroMode ? " active" : "")}
                onClick={() => chooseHeroStyle(h.key)}
              >
                {h.name}
              </button>
            ))}
          </div>
          <div className="group-title">Background Animation (scroll-reactive)</div>
          <div className="hero-style-row" id="bgAnimRow" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
            {BG_ANIMS.map((b) => (
              <button
                key={b.key}
                className={"hero-style-btn" + (ui.bgRowActive && b.key === ui.bgAnim ? " active" : "")}
                onClick={() => chooseBgAnim(b.key)}
              >
                {b.name}
              </button>
            ))}
          </div>
          <div id="themeGroups">
            {THEME_GROUPS.map(([group, items]) => {
              const isPremiumGroup = group === "Most Premium";
              return (
                <Fragment key={group}>
                  <div className={"group-title" + (isPremiumGroup ? " premium" : "")}>
                    {isPremiumGroup ? "★ " + group : group}
                  </div>
                  <div className="theme-grid">
                    {items.map((t) => (
                      <button
                        key={t.key}
                        className={
                          "theme-btn" + (t.premium ? " premium" : "") + (t.key === ui.activeThemeBtn ? " active" : "")
                        }
                        data-key={t.key}
                        onClick={() => selectTheme(t.key)}
                      >
                        <div className="theme-swatch">
                          <span style={{ background: t.colors.bg }}></span>
                          <span style={{ background: t.colors.accent }}></span>
                          <span style={{ background: t.colors.surface }}></span>
                        </div>
                        {t.name}
                      </button>
                    ))}
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
        <div className="panel-body" id="tab-info" style={tabStyle("info")}>
          <h3>{info.name}</h3>
          <div className="info-sub">{info.group}</div>
          <InfoRow label="Industry">{info.meta.industry}</InfoRow>
          <InfoRow label="Best for">{info.meta.bestFor}</InfoRow>
          <InfoRow label="Premium level">{info.meta.premium}</InfoRow>
          <InfoRow label="Modern score">
            <ScoreBar n={info.meta.modern} />
          </InfoRow>
          <InfoRow label="Conversion score">
            <ScoreBar n={info.meta.conversion} />
          </InfoRow>
          <InfoRow label="Dev complexity">{info.meta.complexity}</InfoRow>
          <InfoRow label="Est. dev time">{info.meta.time}</InfoRow>
          <InfoRow label="Typical budget">{formatBudgetDual(info.meta.budget)}</InfoRow>
          <InfoRow label="Suggested for">{info.meta.businesses}</InfoRow>
        </div>
        <div className="panel-body" id="tab-colors" style={tabStyle("colors")}>
          <div className="color-hint">
            Fine-tune the currently selected style. Pick a new theme to reset these back to its defaults.
          </div>
          <div id="colorRows" key={ui.colorRows.nonce}>
            {colorFields.map(([varName, label, val]) => (
              <div className="color-row" key={varName}>
                <label>{label}</label>
                <input
                  type="color"
                  defaultValue={val}
                  data-var={varName}
                  onInput={(e) => {
                    const site = targetFrameEl()?.querySelector<HTMLElement>(".site");
                    if (site) site.style.setProperty(varName, e.currentTarget.value);
                  }}
                />
              </div>
            ))}
          </div>
          <button className="color-reset" id="colorResetBtn" onClick={resetColors}>
            Reset to theme defaults
          </button>
        </div>
        <div className="panel-body" id="tab-export" style={tabStyle("export")}>
          <div className="color-hint">
            Submits the exact style, hero animation, and colors currently selected — as a work order — to ORIGENNT.
          </div>
          <div className="f-field" style={{ marginBottom: "10px" }}>
            <label style={labelStyle}>Client / contact name</label>{" "}
            <input id="woName" ref={woName} type="text" placeholder="Jane Doe" style={inputStyle} />
          </div>
          <div className="f-field" style={{ marginBottom: "10px" }}>
            <label style={labelStyle}>Company</label>{" "}
            <input id="woCompany" ref={woCompany} type="text" placeholder="Company name" style={inputStyle} />
          </div>
          <div className="f-field" style={{ marginBottom: "10px" }}>
            <label style={labelStyle}>Email</label>{" "}
            <input id="woEmail" ref={woEmail} type="text" placeholder="jane@company.com" style={inputStyle} />
          </div>
          <div className="f-field" style={{ marginBottom: "14px" }}>
            <label style={labelStyle}>Notes</label>{" "}
            <textarea
              id="woNotes"
              ref={woNotes}
              rows={3}
              placeholder="Anything specific to flag..."
              style={{ ...inputStyle, fontFamily: "inherit" }}
            />
          </div>
          <button
            className="tb-btn active"
            id="sendWorkOrderBtn"
            style={{
              width: "100%",
              justifyContent: "center",
              padding: "11px",
              fontSize: "12.5px",
              marginBottom: "10px",
            }}
            onClick={sendWorkOrder}
          >
            Email Work Order to ORIGENNT
          </button>{" "}
          <button className="color-reset" id="downloadPageBtn" onClick={onDownload}>
            Download this page as .html
          </button>
          <div className="color-hint" style={{ marginTop: "12px" }}>
            &quot;Email&quot; opens your mail app with the full work order pre-filled and addressed to
            ORIGENNT@GMAIL.COM — one click to send. &quot;Download&quot; saves the exact customized page you&apos;re
            viewing as a standalone HTML file.
          </div>
        </div>
      </div>
    </div>
  );
}
