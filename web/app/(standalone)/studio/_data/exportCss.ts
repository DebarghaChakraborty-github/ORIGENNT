/*
 * Text of the old page's <style> element, verbatim. The old "Download this page as .html" button copied
 * document.querySelector('style').outerHTML into the downloaded file; the CSS Module can't give that back
 * (it is scoped and bundled), so the raw text is kept here for the export only.
 */
export const EXPORT_CSS = String.raw`
/* ============ CORE / RESET ============ */
*,*::before,*::after{box-sizing:border-box;}
html,body{margin:0;padding:0;}
body{font-family:var(--font-body);background:#0b0c10;color:#fff;overflow:hidden;height:100vh;}
img{max-width:100%;display:block;}
button{font-family:inherit;cursor:pointer;}
a{text-decoration:none;color:inherit;}
::-webkit-scrollbar{width:8px;height:8px;}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2);border-radius:4px;}

/* ============ APP SHELL ============ */
#app{position:relative;width:100vw;height:100vh;background:#0b0c10;}

/* ---- Top toolbar ---- */
#toolbar{position:fixed;top:0;left:0;right:0;height:52px;
  background:linear-gradient(90deg,#101114 0%,#15130f 55%,#1a1509 100%);border-bottom:1px solid rgba(201,162,75,.25);
  display:flex;align-items:center;justify-content:space-between;padding:0 14px;z-index:500;transition:transform .35s ease;
  box-shadow:0 2px 18px rgba(0,0,0,.45);}
#toolbar.hidden{transform:translateY(-100%);}
.tb-group{display:flex;align-items:center;gap:6px;}
.tb-brand{font-family:var(--font-body);font-weight:600;font-size:13px;letter-spacing:.06em;color:#fff;display:flex;align-items:center;gap:8px;margin-right:8px;}
.tb-brand img{height:20px;width:auto;display:block;filter:drop-shadow(0 0 6px rgba(201,162,75,.35));}
.tb-brand .dot{width:7px;height:7px;border-radius:50%;background:linear-gradient(135deg,#e8c477,#8a1c2e);box-shadow:0 0 8px rgba(201,162,75,.7);}
.tb-btn{background:transparent;border:1px solid rgba(255,255,255,.12);color:#cfd2d8;font-size:11.5px;padding:6px 10px;border-radius:7px;display:flex;align-items:center;gap:5px;white-space:nowrap;transition:all .15s;}
.tb-btn:hover{background:rgba(255,255,255,.08);color:#fff;border-color:rgba(201,162,75,.4);}
.tb-btn.active{background:linear-gradient(135deg,#d9b45f,#b8863a);border-color:#c9a24b;color:#141414;font-weight:600;}
.tb-sep{width:1px;height:22px;background:rgba(255,255,255,.1);margin:0 4px;}
#showToolbarBtn{position:fixed;top:8px;right:14px;z-index:501;background:#101114;border:1px solid rgba(255,255,255,.15);
  color:#cfd2d8;font-size:11px;padding:6px 10px;border-radius:7px;display:none;}
#showToolbarBtn.show{display:block;}

/* ---- Stage ---- */
#stage{position:absolute;top:52px;left:0;right:340px;bottom:0;display:flex;gap:0;transition:right .35s ease;background:#05060a;
  align-items:stretch;justify-content:center;padding:20px;overflow:hidden;}
#stage.panel-hidden{right:0;}
#stage.presenting{top:0;padding:0;right:0 !important;}

.frame-wrap{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;flex:1;min-width:0;max-width:1400px;}
.frame-wrap + .frame-wrap{border-left:1px solid rgba(255,255,255,.08);}
.device-chip{font-size:10.5px;color:#8a8f98;letter-spacing:.08em;text-transform:uppercase;margin-bottom:8px;flex:0 0 auto;font-family:var(--font-body);}
.frame-scale{flex:1;min-height:0;width:100%;display:flex;justify-content:center;overflow:hidden;}
.frame{background:#fff;height:100%;width:100%;max-width:1400px;overflow-y:auto;overflow-x:hidden;box-shadow:0 30px 80px rgba(0,0,0,.55);
  border-radius:10px;transition:max-width .3s ease, border-radius .3s ease;scroll-behavior:smooth;
  scrollbar-width:thin;scrollbar-color:var(--accent,#c9a24b) transparent;}
.frame::-webkit-scrollbar{width:9px;height:9px;}
.frame::-webkit-scrollbar-track{background:transparent;}
.frame::-webkit-scrollbar-thumb{background:var(--accent,#c9a24b);border-radius:5px;}
.frame.dev-laptop{max-width:1180px;}
.frame.dev-tablet{max-width:834px;border-radius:22px;}
.frame.dev-mobile{max-width:390px;border-radius:34px;}

/* ---- Right control panel ---- */
#panel{position:fixed;top:52px;right:0;bottom:0;width:340px;background:linear-gradient(180deg,#101114 0%,#131210 100%);border-left:1px solid rgba(201,162,75,.15);
  z-index:480;display:flex;flex-direction:column;transition:transform .35s ease;box-shadow:-8px 0 30px rgba(0,0,0,.3);}
#panel.hidden{transform:translateX(100%);}
.panel-tabs{display:flex;border-bottom:1px solid rgba(255,255,255,.08);flex:0 0 auto;}
.panel-tab{flex:1;padding:11px 0;text-align:center;font-size:11.5px;letter-spacing:.05em;color:#8a8f98;background:transparent;border:none;border-bottom:2px solid transparent;transition:color .2s ease;}
.panel-tab.active{color:#fff;border-bottom-color:#c9a24b;}
.panel-tab:hover{color:#e8c477;}
.panel-body{flex:1;overflow-y:auto;padding:16px;}
.panel-body.compact{padding:14px 16px 4px;}
.group-title{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#6b7078;margin:16px 0 8px;font-weight:600;}
.group-title:first-child{margin-top:0;}
.theme-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;}
.theme-btn{background:#17181c;border:1px solid rgba(255,255,255,.08);border-radius:9px;padding:9px 8px;text-align:left;color:#cfd2d8;
  font-size:11.5px;line-height:1.3;font-weight:500;position:relative;transition:all .15s;}
.theme-btn:hover{background:#1d1f24;border-color:rgba(255,255,255,.2);}
.theme-btn.active{background:linear-gradient(135deg,#c9a24b22,#7c1c2e22);border-color:#c9a24b;color:#fff;}
.theme-swatch{display:flex;gap:3px;margin-bottom:6px;}
.theme-swatch span{width:12px;height:12px;border-radius:3px;display:block;}
.compare-toggle-row{display:flex;align-items:center;justify-content:space-between;background:#17181c;border:1px solid rgba(255,255,255,.08);
  border-radius:9px;padding:10px 12px;margin-bottom:14px;}
.switch{width:34px;height:19px;border-radius:20px;background:#2c2e33;position:relative;transition:.2s;flex:0 0 auto;}
.switch.on{background:#c9a24b;}
.switch::after{content:'';position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;background:#fff;transition:.2s;}
.switch.on::after{left:17px;}

/* ---- Info panel ---- */
#infoPanel{border-top:1px solid rgba(255,255,255,.08);padding:14px 16px 18px;flex:0 0 auto;max-height:44vh;overflow-y:auto;}
#infoPanel h3{font-family:var(--font-body);font-size:15px;margin:0 0 3px;color:#fff;}
#infoPanel .info-sub{font-size:11px;color:#8a8f98;margin-bottom:12px;}
.info-row{display:flex;justify-content:space-between;font-size:11.5px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06);color:#cfd2d8;}
.info-row b{color:#fff;font-weight:600;text-align:right;max-width:60%;}
.score-bar{width:64px;height:5px;background:#2c2e33;border-radius:3px;overflow:hidden;display:inline-block;vertical-align:middle;margin-left:6px;}
.score-bar i{display:block;height:100%;background:#c9a24b;}

/* Hero style selector row */
.hero-style-row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:16px;}
.hero-style-btn{background:#17181c;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 4px;text-align:center;color:#cfd2d8;font-size:10.5px;font-weight:500;}
.hero-style-btn.active{background:#c9a24b;color:#141414;border-color:#c9a24b;font-weight:700;}

/* Premium group styling */
.group-title.premium{color:#c9a24b;display:flex;align-items:center;gap:6px;}
.theme-btn.premium{background:linear-gradient(135deg,#1c1408,#17181c);border-color:#c9a24b55;}
.theme-btn.premium:hover{border-color:#c9a24b;}
.theme-btn.premium.active{background:linear-gradient(135deg,#c9a24b33,#7c1c2e33);}

/* Colors tab */
.color-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);}
.color-row label{font-size:12.5px;color:#cfd2d8;font-weight:500;}
.color-row input[type=color]{width:36px;height:28px;border:1px solid rgba(255,255,255,.2);border-radius:6px;background:none;padding:0;}
.color-reset{width:100%;margin-top:16px;background:transparent;border:1px solid rgba(255,255,255,.2);color:#cfd2d8;padding:10px;border-radius:8px;font-size:12px;}
.color-reset:hover{background:rgba(255,255,255,.06);}
.color-hint{font-size:11px;color:#6b7078;line-height:1.5;margin-bottom:6px;}

/* Comparison theme picker (shown only in compare mode) */
#compareBTheme{display:none;}
#compareBTheme.show{display:block;}

/* Presentation exit btn */
#exitPresent{position:fixed;bottom:18px;right:18px;z-index:600;background:#101114;border:1px solid rgba(255,255,255,.2);
  color:#fff;padding:9px 16px;border-radius:30px;font-size:12px;display:none;box-shadow:0 6px 20px rgba(0,0,0,.4);}
#exitPresent.show{display:block;}

/* icons */
.ic{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}

@media (max-width:900px){
  #panel{width:100%;height:60%;top:auto;bottom:0;border-left:none;border-top:1px solid rgba(255,255,255,.08);}
  #stage{right:0;bottom:60%;}
  #stage.panel-hidden{bottom:0;}
}

/* =========================================================
   THEME-AGNOSTIC CONTENT CORE (rendered inside every .frame)
   All differences between themes come from CSS variables +
   family layout classes below.
   ========================================================= */
.site{font-family:var(--font-body,'Outfit',sans-serif);color:var(--text,#1a1a1a);background:var(--bg,#fff);min-height:100%;
  transition:background .5s ease,color .5s ease;animation:siteFadeIn .6s ease both;}
.site *{transition:background-color .35s ease, border-color .35s ease, color .35s ease, transform .35s ease, box-shadow .35s ease;}
.site.no-motion *{transition:none !important;animation:none !important;}
@keyframes siteFadeIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}

/* themed scrollbar — the "cherry on top" finishing touch, tinted per-theme */
.site{scrollbar-width:thin;scrollbar-color:var(--accent) transparent;}
.site::-webkit-scrollbar{width:9px;height:9px;}
.site::-webkit-scrollbar-track{background:transparent;}
.site::-webkit-scrollbar-thumb{background:var(--accent);border-radius:5px;}
.site::-webkit-scrollbar-thumb:hover{background:var(--accent2,var(--accent));}

.container{max-width:1180px;margin:0 auto;padding:0 40px;}
@media (max-width:600px){.container{padding:0 22px;}}

/* NAV (base, overridden per family) */
.s-nav{position:sticky;top:0;z-index:50;display:flex;align-items:center;justify-content:space-between;
  padding:18px 40px;background:var(--nav-bg,#fff);backdrop-filter:var(--nav-blur,none);border-bottom:var(--nav-border,1px solid rgba(0,0,0,.06));gap:14px;}
.s-logo{font-family:var(--font-display);font-weight:600;font-size:19px;letter-spacing:.01em;color:var(--text);display:flex;align-items:center;gap:9px;white-space:nowrap;}
.s-logo .mark{width:9px;height:9px;border-radius:50%;background:var(--accent);flex:0 0 auto;}
.s-logo img.logo-mark{height:22px;width:auto;display:block;flex:0 0 auto;}
.s-links{display:flex;gap:22px;list-style:none;margin:0;padding:0;font-size:13px;font-weight:500;color:var(--muted);flex-wrap:nowrap;overflow:hidden;}
.s-links li{cursor:default;white-space:nowrap;}
.s-cta-nav{background:var(--accent);color:var(--on-accent,#fff);padding:9px 18px;border-radius:var(--radius-btn,8px);font-size:12.5px;font-weight:600;white-space:nowrap;flex:0 0 auto;}

/* ---- Hamburger toggle (hidden on desktop) ---- */
.s-burger{display:none;flex-direction:column;justify-content:center;align-items:center;gap:5px;width:38px;height:38px;
  border-radius:8px;background:transparent;border:1px solid var(--border-color,rgba(0,0,0,.15));flex:0 0 auto;order:5;}
.s-burger span{display:block;width:18px;height:2px;background:var(--text);border-radius:2px;transition:transform .28s ease,opacity .2s ease;}
.s-nav.mobile-open .s-burger span:nth-child(1){transform:translateY(7px) rotate(45deg);}
.s-nav.mobile-open .s-burger span:nth-child(2){opacity:0;}
.s-nav.mobile-open .s-burger span:nth-child(3){transform:translateY(-7px) rotate(-45deg);}

/* ---- Mobile dropdown menu (shared across all families) ---- */
.s-mobile-menu{display:none;position:absolute;top:100%;left:0;right:0;background:var(--nav-bg,var(--bg));
  border-bottom:1px solid var(--border-color,rgba(0,0,0,.08));box-shadow:0 18px 40px rgba(0,0,0,.18);z-index:100;
  max-height:0;overflow:hidden;opacity:0;transition:max-height .32s ease, opacity .25s ease;}
.s-mobile-menu.open{display:block;max-height:70vh;overflow-y:auto;opacity:1;}
.s-mobile-menu ul{list-style:none;margin:0;padding:10px 40px 18px;}
.s-mobile-menu li{padding:13px 0;font-size:14.5px;font-weight:500;color:var(--text);border-bottom:1px solid var(--border-color,rgba(0,0,0,.06));}
.s-mobile-menu li:last-child{border-bottom:none;}
.s-mobile-menu .s-cta-nav{display:inline-block;margin-top:14px;}

@media (max-width:1040px){
  .s-links{display:none;}
  .s-burger{display:flex;}
}
@media (max-width:420px){
  .s-nav{padding:16px 22px;}
  .s-mobile-menu ul{padding:8px 22px 16px;}
}


/* HERO */
.s-hero{padding:var(--hero-pad,110px 40px 90px);position:relative;overflow:hidden;background:var(--hero-bg,var(--bg));}
.s-hero-inner{max-width:1180px;margin:0 auto;position:relative;z-index:2;}
.s-eyebrow{display:inline-block;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);
  border:1px solid var(--accent);padding:6px 14px;border-radius:20px;margin-bottom:24px;font-weight:600;}
.s-h1{font-family:var(--font-display);font-size:var(--h1-size,58px);line-height:1.06;font-weight:var(--h1-weight,600);
  letter-spacing:var(--h1-tracking,-0.01em);color:var(--text);max-width:820px;margin:0 0 22px;}
.s-hero-sub{font-size:17px;line-height:1.6;color:var(--muted);max-width:560px;margin:0 0 34px;}
.s-hero-ctas{display:flex;gap:14px;flex-wrap:wrap;}
@media (max-width:700px){.s-h1{font-size:38px;}}

.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 26px;border-radius:var(--radius-btn,8px);font-size:13.5px;font-weight:600;
  border:var(--btn-border,none);background:var(--btn-bg,var(--accent));color:var(--btn-color,#fff);box-shadow:var(--btn-shadow,none);
  position:relative;overflow:hidden;isolation:isolate;}
.btn.ghost{background:transparent;color:var(--text);border:1.5px solid var(--border-color,rgba(0,0,0,.15));}
.btn::before{content:'';position:absolute;top:0;left:-60%;width:40%;height:100%;z-index:1;pointer-events:none;
  background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-18deg);transition:left .55s ease;}
.btn:hover::before{left:130%;}
.site.no-motion .btn::before{display:none;}

/* SECTION generic */
.s-section{padding:var(--section-pad,90px 40px);}
.s-section.alt{background:var(--surface,var(--bg));}
.s-head{max-width:640px;margin:0 0 50px;}
.s-kicker{font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px;}
.s-h2{font-family:var(--font-display);font-size:var(--h2-size,36px);font-weight:var(--h1-weight,600);color:var(--text);margin:0 0 14px;letter-spacing:var(--h1-tracking,-0.01em);}
.s-p{font-size:15px;line-height:1.7;color:var(--muted);}

/* grids */
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
@media (max-width:900px){.grid-3,.grid-4{grid-template-columns:1fr 1fr;}}
@media (max-width:600px){.grid-3,.grid-4{grid-template-columns:1fr;}}

/* card generic */
.card{background:var(--card-bg,var(--surface,#f7f7f8));border:var(--card-border,1px solid rgba(0,0,0,.06));
  border-radius:var(--radius-card,14px);padding:28px 24px;box-shadow:var(--card-shadow,none);backdrop-filter:var(--card-blur,none);}
.card-ic{width:38px;height:38px;border-radius:10px;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:16px;font-size:16px;}
.card h4{font-family:var(--font-display);font-size:17px;margin:0 0 8px;color:var(--text);font-weight:600;}
.card p{font-size:13.5px;line-height:1.6;color:var(--muted);margin:0;}

/* practices */
.practice-card{border-radius:var(--radius-card,14px);padding:34px 26px;background:var(--card-bg,var(--surface));border:var(--card-border,1px solid rgba(0,0,0,.06));box-shadow:var(--card-shadow,none);}
.practice-num{font-family:var(--font-mono,monospace);font-size:12px;color:var(--accent);margin-bottom:14px;letter-spacing:.06em;}
.practice-card h3{font-family:var(--font-display);font-size:22px;margin:0 0 10px;color:var(--text);}

/* industries chips */
.chip-grid{display:flex;flex-wrap:wrap;gap:10px;}
.chip{padding:10px 18px;border-radius:30px;background:var(--surface);border:1px solid var(--border-color,rgba(0,0,0,.08));font-size:13px;color:var(--text);font-weight:500;}

/* case studies */
.case-card{border-radius:var(--radius-card,14px);overflow:hidden;background:var(--card-bg,var(--surface));border:var(--card-border,1px solid rgba(0,0,0,.06));box-shadow:var(--card-shadow,none);}
.case-media{height:150px;background:linear-gradient(135deg,var(--accent),var(--accent2,var(--accent)));}
.case-body{padding:22px;}
.case-tag{font-size:10.5px;text-transform:uppercase;letter-spacing:.08em;color:var(--accent);font-weight:700;margin-bottom:8px;}

/* pricing */
.price-card{border-radius:var(--radius-card,14px);padding:32px 26px;background:var(--card-bg,var(--surface));border:var(--card-border,1px solid rgba(0,0,0,.06));box-shadow:var(--card-shadow,none);}
.price-card.feat{border:2px solid var(--accent);position:relative;}
.price-tier{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:700;margin-bottom:10px;}
.price-val{font-family:var(--font-display);font-size:32px;color:var(--text);margin-bottom:6px;}
.price-list{list-style:none;padding:0;margin:20px 0;font-size:13.5px;color:var(--muted);}
.price-list li{padding:7px 0;border-bottom:1px solid rgba(0,0,0,.06);}

/* testimonials */
.quote-card{border-radius:var(--radius-card,14px);padding:30px 26px;background:var(--card-bg,var(--surface));border:var(--card-border,1px solid rgba(0,0,0,.06));box-shadow:var(--card-shadow,none);}
.quote-card p{font-size:14.5px;line-height:1.7;color:var(--text);margin:0 0 18px;}
.quote-who{font-size:12.5px;color:var(--muted);font-weight:600;}

/* insights */
.insight-card{border-bottom:1px solid rgba(0,0,0,.08);padding:24px 0;display:flex;justify-content:space-between;gap:20px;align-items:flex-start;}
.insight-card:last-child{border-bottom:none;}
.insight-card h4{font-family:var(--font-display);font-size:17px;margin:0 0 6px;color:var(--text);}
.insight-meta{font-size:11.5px;color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap;}

/* contact */
.contact-wrap{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:start;}
@media (max-width:800px){.contact-wrap{grid-template-columns:1fr;}}
.f-field{margin-bottom:16px;}
.f-field label{display:block;font-size:12px;color:var(--muted);margin-bottom:6px;font-weight:600;}
.f-field input,.f-field textarea{width:100%;padding:12px 14px;border-radius:var(--radius-btn,8px);border:1px solid var(--border-color,rgba(0,0,0,.15));
  background:var(--surface);color:var(--text);font-family:inherit;font-size:13.5px;}

/* footer */
.s-footer{padding:60px 40px 30px;background:var(--footer-bg,var(--surface));border-top:1px solid rgba(0,0,0,.06);}
.footer-top{display:flex;justify-content:space-between;flex-wrap:wrap;gap:30px;margin-bottom:40px;}
.footer-col h5{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin:0 0 14px;}
.footer-col a{display:block;font-size:13.5px;color:var(--text);margin-bottom:9px;}
.footer-bottom{font-size:11.5px;color:var(--muted);border-top:1px solid rgba(0,0,0,.06);padding-top:22px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;}

/* =========================================================
   LAYOUT FAMILIES — structural differentiation per family
   ========================================================= */

/* ---- fam-minimal ---- */
.fam-minimal .s-nav{padding:26px 48px;}
.fam-minimal .s-links{gap:34px;}
.fam-minimal .s-hero{padding:140px 48px 100px;text-align:left;}
.fam-minimal .s-eyebrow{border-radius:0;border:none;border-bottom:2px solid var(--accent);padding:0 0 6px;}
.fam-minimal .card,.fam-minimal .practice-card,.fam-minimal .case-card,.fam-minimal .price-card,.fam-minimal .quote-card{border-radius:2px;}

/* ---- fam-glass ---- */
.fam-glass{background:var(--hero-bg);}
.fam-glass .s-nav{margin:16px 32px 0;border-radius:20px;padding:14px 26px;background:rgba(255,255,255,.12);backdrop-filter:blur(16px) saturate(160%);
  border:1px solid rgba(255,255,255,.25);position:sticky;top:16px;}
.fam-glass .s-hero{background:var(--hero-bg);position:relative;}
.fam-glass .s-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 20%,var(--accent2,var(--accent)) 0%,transparent 45%),radial-gradient(circle at 80% 60%,var(--accent) 0%,transparent 40%);opacity:.35;}
.fam-glass .card,.fam-glass .practice-card,.fam-glass .case-card,.fam-glass .price-card,.fam-glass .quote-card{background:rgba(255,255,255,.14);backdrop-filter:blur(14px) saturate(160%);border:1px solid rgba(255,255,255,.25);border-radius:20px;}
.fam-glass .btn{backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.4);}

/* ---- fam-neu ---- */
.fam-neu .s-nav{background:var(--bg);border:none;padding:20px 40px;}
.fam-neu .card,.fam-neu .practice-card,.fam-neu .case-card,.fam-neu .price-card,.fam-neu .quote-card{
  background:var(--bg);border:none;border-radius:22px;
  box-shadow: 9px 9px 18px var(--neu-dark,rgba(0,0,0,.12)), -9px -9px 18px var(--neu-light,rgba(255,255,255,.9));}
.fam-neu .btn{box-shadow:6px 6px 12px var(--neu-dark,rgba(0,0,0,.15)), -6px -6px 12px var(--neu-light,rgba(255,255,255,.9));background:var(--bg);color:var(--accent);}
.fam-neu .s-cta-nav{box-shadow:4px 4px 10px var(--neu-dark,rgba(0,0,0,.15)), -4px -4px 10px var(--neu-light,rgba(255,255,255,.9));background:var(--bg);color:var(--accent);}

/* ---- fam-material ---- */
.fam-material .s-nav{box-shadow:0 2px 10px rgba(0,0,0,.08);}
.fam-material .card,.fam-material .practice-card,.fam-material .case-card,.fam-material .price-card,.fam-material .quote-card{
  border:none;border-radius:16px;box-shadow:0 2px 6px rgba(0,0,0,.08),0 10px 26px rgba(0,0,0,.08);}
.fam-material .btn{border-radius:10px;box-shadow:0 4px 14px color-mix(in srgb, var(--accent) 45%, transparent);}
.fam-material .s-hero{background:linear-gradient(180deg,var(--surface),var(--bg));}

/* ---- fam-bento ---- */
.fam-bento .s-section .grid-3{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:150px;gap:16px;}
.fam-bento .s-section .grid-3 .card:nth-child(1){grid-column:span 2;grid-row:span 2;}
.fam-bento .s-section .grid-3 .card:nth-child(4){grid-column:span 2;}
.fam-bento .card,.fam-bento .practice-card,.fam-bento .case-card,.fam-bento .price-card,.fam-bento .quote-card{border-radius:20px;height:100%;}
@media (max-width:900px){.fam-bento .s-section .grid-3{grid-template-columns:1fr 1fr;}}

/* ---- fam-editorial ---- */
.fam-editorial .s-nav{border-bottom:1px solid var(--text);padding:20px 48px;}
.fam-editorial .s-links{gap:0;}
.fam-editorial .s-links li{border-left:1px solid var(--border-color,rgba(0,0,0,.15));padding:0 16px;}
.fam-editorial .s-links li:first-child{border-left:none;padding-left:0;}
.fam-editorial .s-hero{padding:70px 48px 90px;border-bottom:1px solid var(--border-color,rgba(0,0,0,.12));}
.fam-editorial .s-h1{font-style:italic;}
.fam-editorial .s-eyebrow{border-radius:0;border:none;text-decoration:underline;padding:0;}
.fam-editorial .card,.fam-editorial .practice-card,.fam-editorial .case-card,.fam-editorial .price-card,.fam-editorial .quote-card{
  border-radius:0;border:none;border-top:2px solid var(--text);background:transparent;padding-left:0;padding-right:0;}
.fam-editorial .btn{border-radius:0;}
.fam-editorial .s-section{border-bottom:1px solid var(--border-color,rgba(0,0,0,.1));}

/* ---- fam-corporate ---- */
.fam-corporate .s-nav{padding:22px 48px;border-bottom:3px solid var(--accent);}
.fam-corporate .s-logo{font-family:var(--font-display);letter-spacing:.02em;}
.fam-corporate .s-hero{background:var(--surface);}
.fam-corporate .card,.fam-corporate .practice-card,.fam-corporate .case-card,.fam-corporate .price-card,.fam-corporate .quote-card{
  border-radius:4px;border-top:3px solid var(--accent);}
.fam-corporate .btn{border-radius:3px;}
.fam-corporate .s-cta-nav{border-radius:3px;}

/* ---- fam-luxury ---- */
.fam-luxury{background:var(--bg);}
.fam-luxury .s-nav{padding:30px 50px;justify-content:center;position:relative;border-bottom:1px solid rgba(255,255,255,.12);}
.fam-luxury .s-nav .s-links{position:absolute;right:50px;}
.fam-luxury .s-nav .s-cta-nav{position:absolute;right:0;display:none;}
.fam-luxury .s-hero{text-align:center;padding:160px 40px 120px;}
.fam-luxury .s-hero-inner{margin:0 auto;}
.fam-luxury .s-h1{margin-left:auto;margin-right:auto;font-weight:500;}
.fam-luxury .s-hero-ctas{justify-content:center;}
.fam-luxury .s-eyebrow{border-radius:0;letter-spacing:.24em;border:none;}
.fam-luxury .card,.fam-luxury .practice-card,.fam-luxury .case-card,.fam-luxury .price-card,.fam-luxury .quote-card{
  border-radius:0;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.02);}
.fam-luxury .btn{border-radius:0;letter-spacing:.06em;transition:all .6s ease !important;}
.fam-luxury .s-head{margin-left:auto;margin-right:auto;text-align:center;}

/* ---- fam-techsaas ---- */
.fam-techsaas .s-nav{margin:14px 24px 0;border-radius:16px;padding:12px 22px;background:var(--nav-bg);box-shadow:0 4px 20px rgba(0,0,0,.06);position:sticky;top:14px;}
.fam-techsaas .s-h1{background:linear-gradient(100deg,var(--text) 30%,var(--accent) 70%);-webkit-background-clip:text;background-clip:text;color:transparent;}
.fam-techsaas .card,.fam-techsaas .practice-card,.fam-techsaas .case-card,.fam-techsaas .price-card,.fam-techsaas .quote-card{
  border-radius:18px;box-shadow:0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.06);}
.fam-techsaas .btn{border-radius:100px;}
.fam-techsaas .s-cta-nav{border-radius:100px;}

/* ---- fam-bold ---- */
.fam-bold{background:var(--bg);}
.fam-bold .s-nav{background:rgba(10,10,14,.7);backdrop-filter:blur(12px);border-bottom:1px solid var(--accent2,var(--accent));}
.fam-bold .s-hero{position:relative;background:var(--hero-bg);}
.fam-bold .s-hero::before{content:'';position:absolute;inset:0;background:var(--mesh, radial-gradient(circle at 30% 20%, var(--accent), transparent 50%), radial-gradient(circle at 75% 70%, var(--accent2,var(--accent)), transparent 50%));
  opacity:.55;animation:meshMove 12s ease-in-out infinite alternate;}
@keyframes meshMove{0%{transform:scale(1) translate(0,0);}100%{transform:scale(1.15) translate(2%,-2%);}}
.site.no-motion .fam-bold .s-hero::before{animation:none;}
.fam-bold .s-h1{text-shadow:0 0 40px color-mix(in srgb, var(--accent) 40%, transparent);}
.fam-bold .card,.fam-bold .practice-card,.fam-bold .case-card,.fam-bold .price-card,.fam-bold .quote-card{
  border:1px solid var(--accent);box-shadow:0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent), 0 0 30px color-mix(in srgb, var(--accent) 25%, transparent);}
.fam-bold .btn{box-shadow:0 0 24px color-mix(in srgb, var(--accent) 55%, transparent);}

/* ---- fam-animhero (Most Premium: Animated Flow) ---- */
.fam-animhero .s-hero{background:var(--hero-bg);padding:150px 40px 130px;overflow:hidden;}
.fam-animhero .s-hero .hero-flow-svg{position:absolute;inset:0;width:100%;height:100%;z-index:0;opacity:.9;}
.fam-animhero .s-hero .hero-flow-svg .flow-line{stroke:var(--accent);stroke-width:1.4;fill:none;stroke-dasharray:8 10;animation:flowDash 3.2s linear infinite;opacity:.55;}
.fam-animhero .s-hero .hero-flow-svg .flow-node{fill:var(--accent2);animation:nodePulse 2.4s ease-in-out infinite;}
.fam-animhero .s-hero .hero-flow-svg .flow-node.n2{animation-delay:.5s;}
.fam-animhero .s-hero .hero-flow-svg .flow-node.n3{animation-delay:1s;}
.fam-animhero .s-hero .hero-flow-svg .flow-node.n4{animation-delay:1.5s;}
@keyframes flowDash{to{stroke-dashoffset:-180;}}
@keyframes nodePulse{0%,100%{r:4;opacity:.5;}50%{r:7;opacity:1;}}
.site.no-motion .fam-animhero .flow-line, .site.no-motion .fam-animhero .flow-node{animation:none !important;}
.fam-animhero .s-hero-inner{position:relative;z-index:2;}
.fam-animhero .s-h1{font-weight:600;}
.fam-animhero .card,.fam-animhero .practice-card,.fam-animhero .case-card,.fam-animhero .price-card,.fam-animhero .quote-card{
  border-radius:14px;border:1px solid var(--border-color);position:relative;overflow:hidden;}
.fam-animhero .card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--accent),transparent);
  animation:cardScan 3.5s linear infinite;}
@keyframes cardScan{0%{transform:translateX(-100%);}100%{transform:translateX(100%);}}
.site.no-motion .fam-animhero .card::before{animation:none;}
.fam-animhero .btn{border-radius:100px;}

/* ---- fam-photoreal (Most Premium: Apple/Samsung hi-tech photography) ---- */
.fam-photoreal .s-hero{padding:0;}
.fam-photoreal .s-hero-photo-wrap{position:relative;min-height:640px;display:flex;align-items:center;}
.fam-photoreal .s-hero-photo-wrap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.62) saturate(1.05);}
.fam-photoreal .s-hero-photo-wrap .s-hero-inner{position:relative;z-index:2;padding:110px 60px;color:#fff;}
.fam-photoreal .s-hero-photo-wrap .s-h1{color:#fff;}
.fam-photoreal .s-hero-photo-wrap .s-hero-sub{color:rgba(255,255,255,.82);}
.fam-photoreal .s-eyebrow{border-color:rgba(255,255,255,.6);color:#fff;}
.fam-photoreal .case-media{height:190px;overflow:hidden;background:none;}
.fam-photoreal .case-media img{width:100%;height:100%;object-fit:cover;transform:scale(1.02);transition:transform .5s ease;}
.fam-photoreal .case-card:hover .case-media img{transform:scale(1.08);}
.fam-photoreal .card,.fam-photoreal .practice-card,.fam-photoreal .price-card,.fam-photoreal .quote-card{border-radius:20px;box-shadow:0 20px 50px rgba(0,0,0,.12);border:none;}
.fam-photoreal .case-card{border-radius:20px;box-shadow:0 20px 50px rgba(0,0,0,.12);border:none;}
.fam-photoreal .btn{border-radius:980px;}
.fam-photoreal .s-nav{backdrop-filter:blur(10px);}

/* ---- fam-interactive (Most Premium: Ultra-Interactive Realism) ---- */
.fam-interactive{position:relative;}
.fam-interactive .spotlight{position:fixed;width:420px;height:420px;border-radius:50%;pointer-events:none;z-index:1;
  background:radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent) 0%, transparent 70%);transform:translate(-50%,-50%);}
.fam-interactive .card,.fam-interactive .practice-card,.fam-interactive .case-card,.fam-interactive .price-card,.fam-interactive .quote-card{
  border-radius:18px;box-shadow:0 20px 45px rgba(0,0,0,.14);border:1px solid var(--border-color);will-change:transform;
  transform-style:preserve-3d;}
.fam-interactive .btn{position:relative;overflow:hidden;}
.fam-interactive .s-hero{perspective:1200px;}
.fam-interactive .s-hero-inner{transition:transform .12s ease-out;}

/* ---- Hero mode overlays (independent of theme family) ---- */
.s-hero{position:relative;}
.s-hero.hero-mode-animated::after{content:'';position:absolute;inset:-20%;z-index:0;
  background:conic-gradient(from 0deg, var(--accent), var(--accent2,var(--accent)), var(--accent));
  opacity:.16;filter:blur(70px);animation:heroSpin 16s linear infinite;}
@keyframes heroSpin{to{transform:rotate(360deg);}}
.site.no-motion .s-hero.hero-mode-animated::after{animation:none;}
.s-hero.hero-mode-animated .s-hero-inner{position:relative;z-index:2;}
.hero-particles-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;}
.s-hero.hero-mode-particles .s-hero-inner{position:relative;z-index:2;}
.s-hero.hero-mode-parallax .s-hero-inner{position:relative;z-index:2;}

/* ---- Custom cursor ring — active across the whole site (not just one family) ---- */
.site{cursor:none;}
.site *{cursor:none;}
.site input,.site textarea,.site .f-field *{cursor:text;}
.site.no-motion .cursor-dot,.site.no-motion .cursor-ring{display:none;}
.site.no-motion, .site.no-motion *{cursor:auto;}

/* ---- fam-dynamic (Most Premium: Dynamic Motion — total dynamic layout) ---- */
.fam-dynamic .s-nav{position:sticky;top:0;background:transparent;border:none;padding:28px 52px;transition:background .35s ease, padding .35s ease, backdrop-filter .35s ease;z-index:60;}
.fam-dynamic .s-nav.scrolled{background:rgba(8,9,12,.82);backdrop-filter:blur(16px);padding:16px 52px;border-bottom:1px solid rgba(255,255,255,.08);}
.fam-dynamic .s-nav .s-links,.fam-dynamic .s-nav .s-logo{color:#fff;}
.fam-dynamic .s-hero{height:100vh;min-height:640px;padding:0;display:flex;align-items:flex-end;overflow:hidden;}
.fam-dynamic .hero-photo-bg{position:absolute;inset:0;background-size:cover;background-position:center;animation:kenBurns 24s ease-in-out infinite alternate;}
.site.no-motion .fam-dynamic .hero-photo-bg{animation:none;}
@keyframes kenBurns{0%{transform:scale(1);}100%{transform:scale(1.14);}}
.fam-dynamic .s-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.35) 45%, rgba(0,0,0,.82) 100%);z-index:1;}
.fam-dynamic .s-hero-inner{position:relative;z-index:2;padding:0 52px 110px;max-width:900px;}
.fam-dynamic .s-h1{color:#fff;font-size:68px;font-weight:500;}
.fam-dynamic .s-hero-sub{color:rgba(255,255,255,.82);}
.fam-dynamic .s-eyebrow{color:#fff;border-color:rgba(255,255,255,.55);}
.fam-dynamic .s-section{padding:130px 52px;}
.fam-dynamic .dyn-photo-band{position:relative;min-height:560px;display:flex;align-items:center;margin:0 -52px;}
.fam-dynamic .dyn-photo-band img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.42);}
.fam-dynamic .dyn-photo-band .container{position:relative;z-index:2;padding:90px 52px;}
.fam-dynamic .dyn-photo-band .s-h2,.fam-dynamic .dyn-photo-band .s-kicker{color:#fff;}
.fam-dynamic .dyn-photo-band .practice-card{background:rgba(255,255,255,.08);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.2);color:#fff;}
.fam-dynamic .dyn-photo-band .practice-card p{color:rgba(255,255,255,.78);}
.fam-dynamic .card,.fam-dynamic .practice-card,.fam-dynamic .case-card,.fam-dynamic .price-card,.fam-dynamic .quote-card{
  border-radius:22px;background:rgba(255,255,255,.05);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14);box-shadow:0 20px 50px rgba(0,0,0,.3);}
.fam-dynamic .btn{border-radius:100px;}
.fam-dynamic .case-media{background:linear-gradient(135deg,var(--accent),var(--accent2));}

/* scroll reveal (used by fam-dynamic) */
.reveal{opacity:0;transform:translateY(36px);transition:opacity .7s cubic-bezier(.16,.8,.3,1), transform .7s cubic-bezier(.16,.8,.3,1);}
.reveal.in-view{opacity:1;transform:translateY(0);}

/* animated custom cursor (fam-dynamic) */
.cursor-dot{position:fixed;width:8px;height:8px;border-radius:50%;background:var(--accent);pointer-events:none;z-index:9999;opacity:0;transform:translate(-50%,-50%);transition:opacity .2s ease;}
.cursor-ring{position:fixed;width:38px;height:38px;border-radius:50%;border:1.5px solid var(--accent);pointer-events:none;z-index:9998;opacity:0;transform:translate(-50%,-50%);transition:opacity .2s ease, width .25s ease, height .25s ease, background .25s ease;}
.cursor-ring.cursor-hover{width:66px;height:66px;background:color-mix(in srgb, var(--accent) 16%, transparent);}

/* ---- Background Animation layer (independent, 5 modes, works with any theme) ---- */
.site.bg-anim-on .s-nav:not(.scrolled){background:transparent;}
.site.bg-anim-on .s-hero{background:transparent;}
.site.bg-anim-on .s-section{background:transparent;}
.site.bg-anim-on .s-section.alt{background:color-mix(in srgb, var(--surface) 55%, transparent);backdrop-filter:blur(6px);}
.site.bg-anim-on .s-footer{background:color-mix(in srgb, var(--surface) 68%, transparent);backdrop-filter:blur(6px);}
.bg-anim-layer{position:absolute;top:0;left:0;right:0;height:130%;z-index:0;pointer-events:none;overflow:hidden;}
.site > .s-hero, .site > .s-section, .site > .s-footer{position:relative;z-index:1;}

.bg-anim-gradient-scroll{background:linear-gradient(120deg, var(--accent), var(--accent2,var(--accent)), var(--accent));
  background-size:300% 300%;opacity:.2;animation:gradientDrift 20s ease infinite;}
@keyframes gradientDrift{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
.site.no-motion .bg-anim-gradient-scroll{animation:none;}

.bg-anim-grid-parallax{background-image:linear-gradient(var(--border-color) 1px, transparent 1px), linear-gradient(90deg, var(--border-color) 1px, transparent 1px);
  background-size:46px 46px;opacity:.45;}

.bg-anim-particle-drift canvas{width:100%;height:100%;display:block;opacity:.5;}

.bg-anim-morph-blobs .blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.32;animation:blobMorph 16s ease-in-out infinite;}
.bg-anim-morph-blobs .blob.b1{width:520px;height:520px;background:var(--accent);top:0;left:-8%;}
.bg-anim-morph-blobs .blob.b2{width:420px;height:420px;background:var(--accent2,var(--accent));top:38%;right:-8%;animation-delay:3s;}
.bg-anim-morph-blobs .blob.b3{width:380px;height:380px;background:var(--accent);bottom:4%;left:22%;animation-delay:6s;}
@keyframes blobMorph{0%,100%{border-radius:50% 50% 50% 50%;transform:translateY(0) scale(1);}50%{border-radius:40% 60% 55% 45%;transform:translateY(28px) scale(1.08);}}
.site.no-motion .bg-anim-morph-blobs .blob{animation:none;}

/* =========================================================
   E-COMMERCE PLATFORM SHOWCASE — shared components + 8 layouts
   ========================================================= */
.shop-annbar{background:var(--accent);color:var(--on-accent);text-align:center;font-size:11.5px;padding:9px;letter-spacing:.05em;font-weight:600;}
.shop-cat-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;}
.shop-cat-tile{border-radius:var(--radius-card,12px);overflow:hidden;position:relative;height:150px;background:var(--surface);
  display:flex;align-items:flex-end;padding:16px;font-weight:700;font-size:13px;color:#fff;border:1px solid var(--border-color);
  background-size:cover;background-position:center;transition:transform .4s ease, box-shadow .4s ease;}
.shop-cat-tile:hover{transform:translateY(-4px);box-shadow:0 16px 30px rgba(0,0,0,.22);}
.shop-cat-tile::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.72) 100%);z-index:0;}
.shop-cat-tile span{position:relative;z-index:1;letter-spacing:.02em;}
@media (max-width:900px){.shop-cat-grid{grid-template-columns:repeat(3,1fr);}}
@media (max-width:520px){.shop-cat-grid{grid-template-columns:repeat(2,1fr);gap:10px;}.shop-cat-tile{height:120px;font-size:12px;}}

.product-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
@media (max-width:900px){.product-grid{grid-template-columns:repeat(2,1fr);}}
@media (max-width:480px){.product-grid{grid-template-columns:1fr 1fr;gap:12px;}}
.product-card{background:var(--card-bg,var(--surface));border:var(--card-border,1px solid rgba(0,0,0,.07));border-radius:var(--radius-card,14px);overflow:hidden;box-shadow:var(--card-shadow,none);transition:transform .35s ease, box-shadow .35s ease;}
.product-card:hover{transform:translateY(-6px);box-shadow:0 20px 40px rgba(0,0,0,.14);}
.product-media{aspect-ratio:1/1;background:linear-gradient(135deg,var(--accent),var(--accent2,var(--accent)));position:relative;overflow:hidden;}
.product-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease;}
.product-card:hover .product-media img{transform:scale(1.08);}
.product-badge{position:absolute;top:10px;left:10px;background:var(--accent);color:var(--on-accent);font-size:10px;font-weight:700;padding:4px 9px;border-radius:20px;letter-spacing:.03em;z-index:2;}
.product-info{padding:16px;}
.product-info h4{margin:0 0 5px;font-size:13.5px;font-weight:600;color:var(--text);}
.product-price{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:baseline;font-size:14px;font-weight:700;color:var(--text);}
.product-price .old{text-decoration:line-through;color:var(--muted);font-weight:500;font-size:12px;}
.product-price .price-inr{font-size:11.5px;font-weight:500;color:var(--muted);}
.product-rating{color:var(--accent);font-size:11.5px;margin-top:5px;letter-spacing:1px;}
.value-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center;}
.value-strip div{font-size:12px;color:var(--muted);}
.value-strip strong{display:block;color:var(--text);font-size:13.5px;margin-bottom:4px;}
@media (max-width:700px){.value-strip{grid-template-columns:1fr 1fr;gap:22px 16px;}}
@media (max-width:420px){.value-strip{grid-template-columns:1fr;gap:16px;}}
.newsletter-box{background:var(--surface);border-radius:var(--radius-card,14px);padding:44px;text-align:center;border:1px solid var(--border-color);}
.newsletter-box .nf-input-row{display:flex;gap:8px;justify-content:center;margin-top:18px;max-width:420px;margin-left:auto;margin-right:auto;}
.newsletter-box input{flex:1;padding:12px 16px;border-radius:var(--radius-btn,8px);border:1px solid var(--border-color);font-family:inherit;font-size:13px;background:var(--bg);color:var(--text);}
.countdown{display:flex;gap:10px;}
.countdown div{background:rgba(0,0,0,.35);color:#fff;padding:9px 13px;border-radius:8px;font-weight:700;font-size:17px;min-width:52px;text-align:center;}
.countdown div span{display:block;font-size:9px;opacity:.75;font-weight:400;margin-top:2px;letter-spacing:.04em;}
.filter-chip-row{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:26px;}
.filter-chip{padding:7px 15px;border-radius:20px;border:1px solid var(--border-color);font-size:12px;color:var(--text);background:var(--surface);}
.filter-chip.on{background:var(--accent);color:var(--on-accent);border-color:var(--accent);}

/* ---- 1. fam-shop-minimal — Minimal Boutique ---- */
.fam-shop-minimal .s-nav{border-bottom:1px solid var(--border-color);padding:24px 48px;}
.fam-shop-minimal .s-hero{text-align:center;padding:130px 40px 90px;}
.fam-shop-minimal .s-hero-ctas{justify-content:center;}
.fam-shop-minimal .s-head{text-align:center;margin-left:auto;margin-right:auto;}
.fam-shop-minimal .product-card{border:none;border-radius:0;}
.fam-shop-minimal .product-media{border-radius:0;}
.fam-shop-minimal .btn{border-radius:0;border-bottom:2px solid var(--on-accent);background:transparent;color:var(--text);padding:12px 4px;}
.fam-shop-minimal .btn:not(.ghost){border-bottom:2px solid var(--accent);}

/* ---- 2. fam-shop-bigphoto — Big Photo Hero Marketplace ---- */
.fam-shop-bigphoto .s-hero{padding:0;}
.fam-shop-bigphoto .s-hero-photo-wrap{position:relative;min-height:680px;display:flex;align-items:center;}
.fam-shop-bigphoto .s-hero-photo-wrap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.6);}
.fam-shop-bigphoto .s-hero-photo-wrap .s-hero-inner{position:relative;z-index:2;padding:110px 60px;color:#fff;}
.fam-shop-bigphoto .s-hero-photo-wrap .s-h1{color:#fff;}
.fam-shop-bigphoto .s-hero-photo-wrap .s-hero-sub{color:rgba(255,255,255,.85);}
.fam-shop-bigphoto .s-eyebrow{border-color:rgba(255,255,255,.6);color:#fff;}
.fam-shop-bigphoto .product-media{overflow:hidden;}
.fam-shop-bigphoto .product-media img{transition:transform .5s ease;}
.fam-shop-bigphoto .product-card:hover .product-media img{transform:scale(1.08);}
.fam-shop-bigphoto .btn{border-radius:2px;}

/* ---- 3. fam-shop-editorial — Luxury Fashion Editorial ---- */
.fam-shop-editorial .s-nav{border-bottom:1px solid var(--text);padding:22px 48px;}
.fam-shop-editorial .s-hero{padding:80px 48px 90px;}
.fam-shop-editorial .s-h1{font-style:italic;}
.fam-shop-editorial .product-grid{grid-template-columns:2fr 1fr 1fr;}
@media (max-width:900px){.fam-shop-editorial .product-grid{grid-template-columns:1fr 1fr;}}
@media (max-width:480px){.fam-shop-editorial .product-grid{grid-template-columns:1fr;}}
.fam-shop-editorial .product-card{border:none;border-radius:0;border-top:2px solid var(--text);background:transparent;}
.fam-shop-editorial .product-media{border-radius:0;}
.fam-shop-editorial .btn{border-radius:0;}

/* ---- 4. fam-shop-marketplace — Global Marketplace Grid ---- */
.fam-shop-marketplace .s-nav{box-shadow:0 2px 8px rgba(0,0,0,.06);}
.fam-shop-marketplace .product-grid{grid-template-columns:repeat(5,1fr);gap:12px;}
@media (max-width:900px){.fam-shop-marketplace .product-grid{grid-template-columns:repeat(2,1fr);}}
.fam-shop-marketplace .product-card{border-radius:8px;font-size:12px;}
.fam-shop-marketplace .product-info{padding:10px;}
.fam-shop-marketplace .product-info h4{font-size:12px;}
.fam-shop-marketplace .btn{border-radius:5px;}

/* ---- 5. fam-shop-dtc — Direct-to-Consumer Bold ---- */
.fam-shop-dtc .s-hero{background:var(--accent);text-align:center;padding:130px 40px;}
.fam-shop-dtc .s-hero .s-h1,.fam-shop-dtc .s-hero .s-hero-sub,.fam-shop-dtc .s-hero .s-eyebrow{color:var(--on-accent);border-color:var(--on-accent);}
.fam-shop-dtc .s-hero-ctas{justify-content:center;}
.fam-shop-dtc .product-card{border-radius:22px;border:none;box-shadow:0 14px 30px rgba(0,0,0,.1);}
.fam-shop-dtc .btn{border-radius:100px;font-weight:700;}

/* ---- 6. fam-shop-flashsale — Flash Sale Super-App ---- */
.fam-shop-flashsale .s-hero{background:linear-gradient(135deg,var(--accent),var(--accent2,var(--accent)));text-align:center;padding:90px 40px;}
.fam-shop-flashsale .s-hero .s-h1,.fam-shop-flashsale .s-hero .s-hero-sub{color:#fff;}
.fam-shop-flashsale .s-hero-ctas{justify-content:center;}
.fam-shop-flashsale .s-eyebrow{color:#fff;border-color:#fff;}
.fam-shop-flashsale .product-grid{grid-template-columns:repeat(4,1fr);gap:12px;}
@media (max-width:900px){.fam-shop-flashsale .product-grid{grid-template-columns:repeat(2,1fr);}}
@media (max-width:420px){.fam-shop-flashsale .product-grid{grid-template-columns:1fr;}}
.fam-shop-flashsale .product-card{border-radius:10px;border:2px solid var(--accent);}
.fam-shop-flashsale .btn{border-radius:6px;}

/* ---- 7. fam-shop-tech — Electronics / Tech Store ---- */
.fam-shop-tech .s-nav{border-bottom:1px solid var(--border-color);}
.fam-shop-tech .s-hero{text-align:left;background:linear-gradient(180deg,var(--surface),var(--bg));}
.fam-shop-tech .product-card{border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.05);}
.fam-shop-tech .product-info h4{font-family:var(--font-mono);font-size:12.5px;}
.fam-shop-tech .btn{border-radius:8px;}

/* ---- 8. fam-shop-artisan — Artisan / Handmade Marketplace ---- */
.fam-shop-artisan .s-nav{background:var(--surface);}
.fam-shop-artisan .s-hero{text-align:center;padding:120px 40px 80px;}
.fam-shop-artisan .s-hero-ctas{justify-content:center;}
.fam-shop-artisan .product-card{border-radius:26px 8px 26px 8px;border:1px solid var(--border-color);}
.fam-shop-artisan .product-media{border-radius:22px 6px 22px 6px;}
.fam-shop-artisan .btn{border-radius:24px;}
`;
