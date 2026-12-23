/*
 * "EXPORT" section of the old studio.html: the work-order email text and the standalone .html download.
 */
import { THEME_MAP } from "../_data/themes";
import { EXPORT_CSS } from "../_data/exportCss";
import { EXPORT_FN_SOURCES as F } from "../_data/exportScript";
import { LOGO_SRC } from "../_data/logo";
import type { StudioState } from "./engine";

export type ClientInfo = { name: string; company: string; email: string; notes: string };

export function targetThemeKey(state: StudioState) {
  return state.compare && state.activePanel === "B" ? state.currentB : state.current;
}

export function buildWorkOrderText(state: StudioState, site: HTMLElement, clientInfo: ClientInfo) {
  const t = THEME_MAP[targetThemeKey(state)];
  const cs = getComputedStyle(site);
  const colors = {
    accent: cs.getPropertyValue("--accent").trim(),
    accent2: cs.getPropertyValue("--accent2").trim(),
    bg: cs.getPropertyValue("--bg").trim(),
    surface: cs.getPropertyValue("--surface").trim(),
    text: cs.getPropertyValue("--text").trim(),
  };
  const lines = [
    "ORIGENNT WEBSITE STYLE — WORK ORDER",
    "=====================================",
    "Date: " + new Date().toLocaleString(),
    "",
    "CLIENT DETAILS",
    "Name: " + (clientInfo.name || "-"),
    "Company: " + (clientInfo.company || "-"),
    "Email: " + (clientInfo.email || "-"),
    "",
    "SELECTED STYLE",
    "Theme: " + t.name + " (" + t.group + ")",
    "Hero style: " + state.heroMode,
    "Device preview used: " + state.device,
    "",
    "COLOR CUSTOMIZATION",
    "Accent: " + colors.accent,
    "Accent 2: " + colors.accent2,
    "Background: " + colors.bg,
    "Surface: " + colors.surface,
    "Text: " + colors.text,
    "",
  ];
  if (state.compare) {
    lines.push("COMPARISON MODE WAS ACTIVE");
    lines.push("Panel A theme: " + THEME_MAP[state.current].name);
    lines.push("Panel B theme: " + THEME_MAP[state.currentB].name);
    lines.push("");
  }
  lines.push("NOTES");
  lines.push(clientInfo.notes || "-");
  return lines.join("\n");
}

export function workOrderMailto(state: StudioState, site: HTMLElement, clientInfo: ClientInfo) {
  const body = buildWorkOrderText(state, site, clientInfo);
  const subject = "ORIGENNT Website Style Work Order — " + (clientInfo.company || clientInfo.name || "New Client");
  return "mailto:ORIGENNT@GMAIL.COM?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

/** The old page embedded the logo as a data URI; the download keeps doing that so the file works offline. */
export async function fetchLogoDataUrl(): Promise<string | null> {
  try {
    const blob = await (await fetch(LOGO_SRC)).blob();
    return await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function downloadPage(state: StudioState, site: HTMLElement, logoDataUrl: string | null) {
  const t = THEME_MAP[targetThemeKey(state)];
  const styleBlock = "<style>" + EXPORT_CSS + "</style>";
  const logo = logoDataUrl ?? new URL(LOGO_SRC, window.location.href).href;
  const bodyHTML = site.outerHTML.split(`src="${LOGO_SRC}"`).join(`src="${logo}"`);
  const heroModeScript = `<script>
  var state = {animation:true, heroMode:'${state.heroMode}', bgAnim:'${state.bgAnim}'};
  var particleAnimId=null;
  var scrollHandlers = {A:null};
  ${F.applyHeroMode}
  ${F.initParticles}
  ${F.initInteractive}
  ${F.applyBgAnim}
  ${F.setupScrollBehaviors}
  ${F.initScrollReveal}
  ${F.initCursor}
  window.addEventListener('DOMContentLoaded', function(){
    var root = document.documentElement;
    applyHeroMode(root);
    initInteractive(root, {family:'${t.family}'});
    applyBgAnim(root, 'A');
    setupScrollBehaviors(root, 'A', {family:'${t.family}'});
    initScrollReveal(root, {family:'${t.family}'});
    initCursor(root, {family:'${t.family}'});
  });
  </script>`;
  const fullHTML =
    '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">' +
    "<title>ORIGENNT — " +
    t.name +
    "</title>" +
    '<link rel="preconnect" href="https://fonts.googleapis.com">' +
    '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Outfit:wght@300;400;500;600;700&family=DM+Serif+Display&family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Fraunces:ital,wght@0,500;0,600;1,400&display=swap" rel="stylesheet">' +
    styleBlock +
    "<style>body{overflow:auto !important;height:auto !important;background:" +
    t.colors.bg +
    " !important;color:" +
    t.colors.text +
    " !important;}</style>" +
    "</head><body>" +
    bodyHTML +
    heroModeScript +
    "</body></html>";
  const blob = new Blob([fullHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ORIGENNT-" + t.key + "-customized.html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
