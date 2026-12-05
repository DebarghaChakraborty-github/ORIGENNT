/*
 * Section 2 of the old studio.html inline script ("CONTENT"), verbatim: the markup of the preview website
 * that is rendered inside each frame. The engine (../_components/engine.ts) injects it into the frame like
 * the old script did. The base64 logo (LOGO_ICON_SRC) is now /images/studio/origennt-logo.png.
 */
import type { Theme } from "./themes";
import { LOGO_SRC } from "./logo";

type Product = { name: string; price: number; old: number | null; badge: string | null; rating: string };

export const PHOTO = {
  heroTech: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
  case1: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
  case2: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
  case3: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
  dynamicHero: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80",
  dynamicSection: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80",
  shopHero: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80",
  shopP1: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
  shopP2: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  shopP3: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
  shopP4: "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=600&q=80",
  shopP5: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80",
  shopP6: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
  shopP7: "https://images.unsplash.com/photo-1524532787116-e70228437bbe?auto=format&fit=crop&w=600&q=80",
  shopP8: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
  catWomen: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=70",
  catMen: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=500&q=70",
  catFootwear: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=70",
  catAccessories: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=500&q=70",
  catNew: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=500&q=70",
  catSale: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=500&q=70",
};

function heroFlowSVG(): string {
  return `<svg class="hero-flow-svg" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
  <path class="flow-line" d="M -50 380 C 200 300, 350 420, 600 340 S 950 260, 1250 320"/>
  <path class="flow-line" d="M -50 120 C 250 180, 400 60, 650 140 S 1000 220, 1250 150"/>
  <path class="flow-line" d="M -50 250 C 300 200, 500 280, 700 230 S 1000 180, 1250 240"/>
  <circle class="flow-node n1" cx="220" cy="330" r="4"/>
  <circle class="flow-node n2" cx="560" cy="160" r="4"/>
  <circle class="flow-node n3" cx="800" cy="260" r="4"/>
  <circle class="flow-node n4" cx="1040" cy="200" r="4"/>
 </svg>`;
}

export function siteHTML(t: Theme): string {
  t = t || ({} as Theme);
  const fam = t.family;
  const heroInner = `
      <span class="s-eyebrow">Global Management Consulting</span>
      <h1 class="s-h1">We build the businesses of tomorrow.</h1>
      <p class="s-hero-sub">ORIGENNT partners with ambitious organisations across Growth, Operations, and Workforce to design and execute transformation that compounds — from strategy through to measurable outcomes.</p>
      <div class="s-hero-ctas">
        <a class="btn">Start a conversation</a>
        <a class="btn ghost">View our practices</a>
      </div>`;

  let heroBlock;
  if (fam === "fam-photoreal") {
    heroBlock = `<header class="s-hero"><div class="s-hero-photo-wrap"><img src="${PHOTO.heroTech}" alt=""><div class="s-hero-inner">${heroInner}</div></div></header>`;
  } else if (fam === "fam-animhero") {
    heroBlock = `<header class="s-hero">${heroFlowSVG()}<div class="s-hero-inner">${heroInner}</div></header>`;
  } else if (fam === "fam-dynamic") {
    heroBlock = `<header class="s-hero"><div class="hero-photo-bg" style="background-image:url('${PHOTO.dynamicHero}')"></div><div class="s-hero-inner">${heroInner}</div></header>`;
  } else {
    heroBlock = `<header class="s-hero"><div class="s-hero-inner">${heroInner}</div></header>`;
  }

  const caseMedia =
    fam === "fam-photoreal"
      ? [
          `<div class="case-media"><img src="${PHOTO.case1}" alt=""></div>`,
          `<div class="case-media"><img src="${PHOTO.case2}" alt=""></div>`,
          `<div class="case-media"><img src="${PHOTO.case3}" alt=""></div>`,
        ]
      : ['<div class="case-media"></div>', '<div class="case-media"></div>', '<div class="case-media"></div>'];

  const tiltAttr = fam === "fam-interactive" ? " data-tilt" : "";
  const spotlightEl = fam === "fam-interactive" ? '<div class="spotlight" id="spotlightEl"></div>' : "";

  return `
  <nav class="s-nav">
    <div class="s-logo"><img class="logo-mark" src="${LOGO_SRC}" alt="">ORIGENNT</div>
    <ul class="s-links">
      <li>Home</li><li>About</li><li>Practices</li><li>Industries</li><li>Services</li>
      <li>Case Studies</li><li>Portfolio</li><li>Pricing</li><li>Testimonials</li><li>Insights</li><li>Careers</li><li>Contact</li>
    </ul>
    <a class="s-cta-nav">Start a conversation</a>
    <button class="s-burger" aria-label="Open menu" type="button"><span></span><span></span><span></span></button>
    <div class="s-mobile-menu">
      <ul>
        <li>Home</li><li>About</li><li>Why We Build Websites</li><li>Practices</li><li>Industries</li><li>Services</li>
        <li>Case Studies</li><li>Portfolio</li><li>Pricing</li><li>Testimonials</li><li>Insights</li><li>Careers</li><li>Contact</li>
      </ul>
      <div style="padding:0 40px 24px;"><a class="s-cta-nav">Start a conversation</a></div>
    </div>
  </nav>
  ${spotlightEl}
  ${heroBlock}

  <section class="s-section" id="about">
    <div class="container">
      <div class="s-head">
        <div class="s-kicker">About ORIGENNT</div>
        <h2 class="s-h2">Consulting built for outcomes, not slideware.</h2>
        <p class="s-p">Founded in Bhubaneswar and operating across India, the UK, UAE, USA, Singapore, and Australia, ORIGENNT is a management consultancy built to close the gap between strategy and execution. Our teams embed with clients across Growth, Operations, and Workforce, supported by ORISSON — our dedicated implementation and digital infrastructure division.</p>
      </div>
      <div class="grid-3">
        <div class="card"${tiltAttr}><div class="card-ic">01</div><h4>Independent thinking</h4><p>Recommendations grounded in evidence, not templated frameworks recycled across every client.</p></div>
        <div class="card"${tiltAttr}><div class="card-ic">02</div><h4>Execution-first</h4><p>Every engagement ends in a shipped system, not a deck left on a shelf.</p></div>
        <div class="card"${tiltAttr}><div class="card-ic">03</div><h4>Global bench</h4><p>Practitioners with operating experience across six markets and multiple industries.</p></div>
      </div>
    </div>
  </section>

  <section class="s-section alt" id="why-websites">
    <div class="container">
      <div class="s-head">
        <div class="s-kicker">Why We Build Websites</div>
        <h2 class="s-h2">A consulting firm that builds what it recommends.</h2>
        <p class="s-p">Every ORIGENNT engagement eventually reaches the same wall: the strategy is sound, but the client's digital front door — the website, the platform, the store — can't carry it. So we stopped handing that problem to a separate vendor. Through ORISSON, our implementation and digital infrastructure arm, we design and ship the websites, storefronts, and product experiences that our own recommendations depend on.</p>
      </div>
      <div class="grid-3">
        <div class="card"${tiltAttr}><div class="card-ic">01</div><h4>Strategy needs a shopfront</h4><p>A go-to-market plan, a repositioning, a market entry — all of it eventually lives on a website. We build it so the strategy doesn't stall at handoff.</p></div>
        <div class="card"${tiltAttr}><div class="card-ic">02</div><h4>Execution-first, not slideware</h4><p>We measure our own advice by whether it ships. Building the website ourselves is how we hold ourselves to that standard.</p></div>
        <div class="card"${tiltAttr}><div class="card-ic">03</div><h4>One accountable partner</h4><p>No gap between the consultant who designed the plan and the agency who built the site. One team, one point of accountability, start to finish.</p></div>
      </div>
    </div>
  </section>

  ${
    fam === "fam-dynamic"
      ? `
  <section class="s-section" id="practices">
    <div class="dyn-photo-band">
      <img src="${PHOTO.dynamicSection}" alt="">
      <div class="container">
        <div class="s-head">
          <div class="s-kicker">Our Practices</div>
          <h2 class="s-h2">Three pillars. One integrated system.</h2>
        </div>
        <div class="grid-3">
          <div class="practice-card"${tiltAttr}><div class="practice-num">Pillar 01</div><h3>Growth</h3><p>Go-to-market strategy, market expansion, pricing, and revenue architecture for organisations ready to scale.</p></div>
          <div class="practice-card"${tiltAttr}><div class="practice-num">Pillar 02</div><h3>Operations</h3><p>Process redesign, systems, and governance that turn strategic intent into repeatable operating rhythm.</p></div>
          <div class="practice-card"${tiltAttr}><div class="practice-num">Pillar 03</div><h3>Workforce</h3><p>Organisational design, talent strategy, and change management that make transformation stick.</p></div>
        </div>
      </div>
    </div>
  </section>`
      : `
  <section class="s-section alt" id="practices">
    <div class="container">
      <div class="s-head">
        <div class="s-kicker">Our Practices</div>
        <h2 class="s-h2">Three pillars. One integrated system.</h2>
      </div>
      <div class="grid-3">
        <div class="practice-card"${tiltAttr}><div class="practice-num">Pillar 01</div><h3>Growth</h3><p>Go-to-market strategy, market expansion, pricing, and revenue architecture for organisations ready to scale.</p></div>
        <div class="practice-card"${tiltAttr}><div class="practice-num">Pillar 02</div><h3>Operations</h3><p>Process redesign, systems, and governance that turn strategic intent into repeatable operating rhythm.</p></div>
        <div class="practice-card"${tiltAttr}><div class="practice-num">Pillar 03</div><h3>Workforce</h3><p>Organisational design, talent strategy, and change management that make transformation stick.</p></div>
      </div>
    </div>
  </section>`
  }

  <section class="s-section" id="industries">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Industries</div><h2 class="s-h2">Sector depth across the economy.</h2></div>
      <div class="chip-grid">
        <span class="chip">Manufacturing</span><span class="chip">Financial Services</span><span class="chip">Healthcare</span>
        <span class="chip">Retail & Consumer</span><span class="chip">Technology</span><span class="chip">Public Sector</span>
        <span class="chip">Energy</span><span class="chip">Real Estate</span>
      </div>
    </div>
  </section>

  <section class="s-section alt" id="services">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Services</div><h2 class="s-h2">End-to-end consulting capability.</h2></div>
      <div class="grid-3">
        <div class="card"><div class="card-ic">S</div><h4>Strategy & Transformation</h4><p>Corporate and business unit strategy, operating model redesign, transformation roadmaps.</p></div>
        <div class="card"><div class="card-ic">O</div><h4>Organisational Design</h4><p>Structure, governance, and decision rights aligned to strategic priorities.</p></div>
        <div class="card"><div class="card-ic">M</div><h4>Market Expansion</h4><p>Entry strategy, partner selection, and localisation across new geographies.</p></div>
        <div class="card"><div class="card-ic">D</div><h4>Digital & AI Automation</h4><p>Delivered via ORISSON — infrastructure, automation, and digital execution.</p></div>
        <div class="card"><div class="card-ic">W</div><h4>Workforce Solutions</h4><p>Talent strategy, capability building, and workforce planning.</p></div>
        <div class="card"><div class="card-ic">P</div><h4>Process Optimisation</h4><p>Operational diagnostics and redesign for measurable efficiency gains.</p></div>
      </div>
    </div>
  </section>

  <section class="s-section" id="case-studies">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Case Studies</div><h2 class="s-h2">Selected engagement outcomes.</h2></div>
      <div class="grid-3">
        <div class="case-card"${tiltAttr}>${caseMedia[0]}<div class="case-body"><div class="case-tag">Manufacturing</div><h4>Operating model turnaround</h4><p>Restructured plant operations, lifting throughput within two quarters.</p></div></div>
        <div class="case-card"${tiltAttr}>${caseMedia[1]}<div class="case-body"><div class="case-tag">Retail</div><h4>UAE market entry</h4><p>End-to-end expansion strategy and local partner network design.</p></div></div>
        <div class="case-card"${tiltAttr}>${caseMedia[2]}<div class="case-body"><div class="case-tag">Fintech</div><h4>Workforce redesign</h4><p>Rebuilt organisational structure to support 3x headcount growth.</p></div></div>
      </div>
    </div>
  </section>

  <section class="s-section alt" id="portfolio">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Portfolio</div><h2 class="s-h2">Work across markets and sectors.</h2></div>
      <div class="grid-4">
        <div class="card"><h4>Project Atlas</h4><p>Growth strategy</p></div>
        <div class="card"><h4>Project Meridian</h4><p>Operating model</p></div>
        <div class="card"><h4>Project Northwind</h4><p>Workforce design</p></div>
        <div class="card"><h4>Project Solstice</h4><p>Digital execution</p></div>
      </div>
    </div>
  </section>

  <section class="s-section" id="pricing">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Pricing</div><h2 class="s-h2">Engagement models built for scope, not size.</h2><p class="s-p">Fees are scoped to each engagement and billed in <strong>INR or USD</strong>, depending on the client's home market — see the Theme Info tab in this studio for indicative build budgets in both currencies.</p></div>
      <div class="grid-3">
        <div class="price-card"><div class="price-tier">Starter</div><div class="price-val">On request</div><p class="s-p">Focused diagnostics and a single-practice engagement.</p><ul class="price-list"><li>One practice area</li><li>4–6 week engagement</li><li>Executive readout</li></ul><a class="btn ghost">Enquire</a></div>
        <div class="price-card feat"><div class="price-tier">Growth</div><div class="price-val">On request</div><p class="s-p">Multi-practice transformation with embedded delivery support.</p><ul class="price-list"><li>Two+ practice areas</li><li>3–6 month engagement</li><li>Dedicated engagement lead</li></ul><a class="btn">Enquire</a></div>
        <div class="price-card"><div class="price-tier">Enterprise</div><div class="price-val">On request</div><p class="s-p">Full-scale transformation across Growth, Operations, and Workforce.</p><ul class="price-list"><li>All practice areas</li><li>12+ month partnership</li><li>ORISSON implementation included</li></ul><a class="btn ghost">Enquire</a></div>
      </div>
    </div>
  </section>

  <section class="s-section alt" id="testimonials">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Testimonials</div><h2 class="s-h2">What clients say.</h2></div>
      <div class="grid-3">
        <div class="quote-card"><p>"ORIGENNT gave us a plan we could actually run — and then helped us run it."</p><div class="quote-who">COO, Manufacturing Group</div></div>
        <div class="quote-card"><p>"The clearest strategic thinking we've had from an external partner in years."</p><div class="quote-who">CEO, Fintech Scale-up</div></div>
        <div class="quote-card"><p>"Execution-grade consulting. Nothing sat on a shelf."</p><div class="quote-who">Head of Strategy, Retail Group</div></div>
      </div>
    </div>
  </section>

  <section class="s-section" id="insights">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Insights</div><h2 class="s-h2">Perspectives from our practice.</h2></div>
      <div class="insight-card"><div><h4>What operating model actually means in 2026</h4><p class="s-p">A field guide for leadership teams.</p></div><span class="insight-meta">Strategy</span></div>
      <div class="insight-card"><div><h4>Designing workforce structures for scale</h4><p class="s-p">Lessons from three high-growth engagements.</p></div><span class="insight-meta">Workforce</span></div>
      <div class="insight-card"><div><h4>Market entry playbooks: GCC edition</h4><p class="s-p">What actually determines success in the UAE.</p></div><span class="insight-meta">Growth</span></div>
    </div>
  </section>

  <section class="s-section alt" id="careers">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Careers</div><h2 class="s-h2">Join our bench of operators.</h2><p class="s-p">We hire practitioners, not slide-builders — people who have run the functions they advise on.</p></div>
      <a class="btn">View open roles</a>
    </div>
  </section>

  <section class="s-section" id="contact">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Contact</div><h2 class="s-h2">Start a conversation.</h2></div>
      <div class="contact-wrap">
        <div>
          <p class="s-p">Tell us about the challenge you're facing. A partner from the relevant practice will respond within one business day.</p>
        </div>
        <div>
          <div class="f-field"><label>Full name</label><input type="text" placeholder="Jane Doe"></div>
          <div class="f-field"><label>Work email</label><input type="text" placeholder="jane@company.com"></div>
          <div class="f-field"><label>Company</label><input type="text" placeholder="Company name"></div>
          <div class="f-field"><label>Message</label><textarea rows="3" placeholder="What are you working on?"></textarea></div>
          <a class="btn">Send message</a>
        </div>
      </div>
    </div>
  </section>

  <footer class="s-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-col"><h5>ORIGENNT</h5><a>About</a><a>Practices</a><a>Careers</a></div>
        <div class="footer-col"><h5>Services</h5><a>Growth</a><a>Operations</a><a>Workforce</a></div>
        <div class="footer-col"><h5>Company</h5><a>ORISSON — Digital & Implementation</a><a>Insights</a><a>Contact</a></div>
        <div class="footer-col"><h5>Offices</h5><a>Bhubaneswar</a><a>London</a><a>Dubai</a><a>Singapore</a></div>
      </div>
      <div class="footer-bottom">
        <span>ORIGENNT Private Limited · CIN U70200OD2025PTC051453 · Flat A2/304 MJ Woods, Jagannath Prasad Andharua, Bhubaneswar – 754005, Odisha</span>
        <span>© 2026 ORIGENNT. All rights reserved.</span>
      </div>
    </div>
  </footer>`;
}

const PRODUCTS: Product[] = [
  { name: "Classic Wool Coat", price: 228, old: 290, badge: "-20%", rating: "★★★★★" },
  { name: "Everyday Leather Tote", price: 180, old: null, badge: "New", rating: "★★★★☆" },
  { name: "Structured Blazer", price: 210, old: 260, badge: "-19%", rating: "★★★★★" },
  { name: "Minimalist Sneakers", price: 145, old: null, badge: "Bestseller", rating: "★★★★★" },
  { name: "Cashmere Scarf", price: 95, old: 120, badge: "-21%", rating: "★★★★☆" },
  { name: "Tailored Trousers", price: 135, old: null, badge: null, rating: "★★★★☆" },
  { name: "Signature Sunglasses", price: 120, old: 150, badge: "-20%", rating: "★★★★★" },
  { name: "Heritage Watch", price: 310, old: null, badge: "New", rating: "★★★★★" },
];
const SHOP_PHOTOS = [
  PHOTO.shopP1,
  PHOTO.shopP2,
  PHOTO.shopP3,
  PHOTO.shopP4,
  PHOTO.shopP5,
  PHOTO.shopP6,
  PHOTO.shopP7,
  PHOTO.shopP8,
];

/* ---- USD → INR display helper (indicative rate, for presentation purposes) ---- */
export const USD_INR_RATE = 83;
export function inr(usd: number): string {
  return "₹" + Math.round(usd * USD_INR_RATE).toLocaleString("en-IN");
}

function productCard(p: Product, i: number, usePhoto: boolean): string {
  const media = usePhoto
    ? `<img src="${SHOP_PHOTOS[i % SHOP_PHOTOS.length]}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">`
    : "";
  return `<div class="product-card">
    <div class="product-media">${media}${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}</div>
    <div class="product-info">
      <h4>${p.name}</h4>
      <div class="product-price">$${p.price}${p.old ? `<span class="old">$${p.old}</span>` : ""}<span class="price-inr">${inr(p.price)}</span></div>
      <div class="product-rating">${p.rating}</div>
    </div>
  </div>`;
}

export function siteHTMLShop(t: Theme): string {
  const fam = t.family;
  const usePhoto = true; /* every e-commerce layout now shows real product photography */
  const heroInner = `
      <span class="s-eyebrow">New Season Collection</span>
      <h1 class="s-h1">The new season, elevated.</h1>
      <p class="s-hero-sub">Considered pieces, built to last. Free worldwide shipping on every order over $150 (${inr(150)}), and easy 30-day returns.</p>
      <div class="s-hero-ctas">
        <a class="btn">Shop the collection</a>
        <a class="btn ghost">Explore lookbook</a>
      </div>`;

  let heroBlock;
  if (fam === "fam-shop-bigphoto") {
    heroBlock = `<header class="s-hero"><div class="s-hero-photo-wrap"><img src="${PHOTO.shopHero}" alt=""><div class="s-hero-inner">${heroInner}</div></div></header>`;
  } else {
    heroBlock = `<header class="s-hero"><div class="s-hero-inner">${heroInner}</div></header>`;
  }

  const flashCountdown =
    fam === "fam-shop-flashsale"
      ? `
      <div class="countdown" style="justify-content:center;margin:26px auto 0;">
        <div>12<span>HRS</span></div><div>34<span>MIN</span></div><div>09<span>SEC</span></div>
      </div>`
      : "";

  const filterRow =
    fam === "fam-shop-marketplace"
      ? `
      <div class="filter-chip-row">
        <span class="filter-chip on">All</span><span class="filter-chip">Women</span><span class="filter-chip">Men</span>
        <span class="filter-chip">Accessories</span><span class="filter-chip">Footwear</span><span class="filter-chip">Under $150 (${inr(150)})</span>
      </div>`
      : "";

  return `
  <div class="shop-annbar">Free worldwide shipping on orders over $150 (${inr(150)}) · 30-day easy returns</div>
  <nav class="s-nav">
    <div class="s-logo"><img class="logo-mark" src="${LOGO_SRC}" alt="">NOVA</div>
    <ul class="s-links">
      <li>New In</li><li>Women</li><li>Men</li><li>Accessories</li><li>Sale</li><li>About</li><li>Contact</li>
    </ul>
    <a class="s-cta-nav">Cart (2)</a>
    <button class="s-burger" aria-label="Open menu" type="button"><span></span><span></span><span></span></button>
    <div class="s-mobile-menu">
      <ul>
        <li>New In</li><li>Women</li><li>Men</li><li>Accessories</li><li>Sale</li><li>About</li><li>Contact</li>
      </ul>
      <div style="padding:0 40px 24px;"><a class="s-cta-nav">Cart (2)</a></div>
    </div>
  </nav>

  ${heroBlock}
  ${flashCountdown}

  <section class="s-section" id="categories">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Shop by category</div><h2 class="s-h2">Find your next favourite.</h2></div>
      <div class="shop-cat-grid">
        <div class="shop-cat-tile" style="background-image:url('${PHOTO.catWomen}')"><span>Women</span></div>
        <div class="shop-cat-tile" style="background-image:url('${PHOTO.catMen}')"><span>Men</span></div>
        <div class="shop-cat-tile" style="background-image:url('${PHOTO.catFootwear}')"><span>Footwear</span></div>
        <div class="shop-cat-tile" style="background-image:url('${PHOTO.catAccessories}')"><span>Accessories</span></div>
        <div class="shop-cat-tile" style="background-image:url('${PHOTO.catNew}')"><span>New Arrivals</span></div>
        <div class="shop-cat-tile" style="background-image:url('${PHOTO.catSale}')"><span>Sale</span></div>
      </div>
    </div>
  </section>

  <section class="s-section alt" id="featured">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Featured</div><h2 class="s-h2">This week's edit.</h2></div>
      ${filterRow}
      <div class="product-grid">
        ${PRODUCTS.map((p, i) => productCard(p, i, usePhoto)).join("")}
      </div>
    </div>
  </section>

  <section class="s-section" id="value-props">
    <div class="container">
      <div class="value-strip">
        <div><strong>Free Shipping</strong>On orders over $150 (${inr(150)})</div>
        <div><strong>Easy Returns</strong>30 days, no questions asked</div>
        <div><strong>Secure Checkout</strong>256-bit encrypted payments</div>
        <div><strong>24/7 Support</strong>Real humans, real fast</div>
      </div>
    </div>
  </section>

  <section class="s-section alt" id="reviews">
    <div class="container">
      <div class="s-head"><div class="s-kicker">Reviews</div><h2 class="s-h2">Loved by customers worldwide.</h2></div>
      <div class="grid-3">
        <div class="quote-card"><div class="product-rating">★★★★★</div><p>"Quality is exceptional — this coat looks and feels twice the price."</p><div class="quote-who">Amara O., London</div></div>
        <div class="quote-card"><div class="product-rating">★★★★★</div><p>"Fast shipping, beautiful packaging, and the fit was perfect."</p><div class="quote-who">Kenji T., Tokyo</div></div>
        <div class="quote-card"><div class="product-rating">★★★★☆</div><p>"My third order this year — this is my go-to store now."</p><div class="quote-who">Priya S., Dubai</div></div>
      </div>
    </div>
  </section>

  <section class="s-section" id="newsletter">
    <div class="container">
      <div class="newsletter-box">
        <h2 class="s-h2" style="margin-bottom:6px;">Get 10% off your first order</h2>
        <p class="s-p">Join our list for early access to drops and members-only pricing.</p>
        <div class="nf-input-row"><input type="text" placeholder="Your email address"><a class="btn">Subscribe</a></div>
      </div>
    </div>
  </section>

  <footer class="s-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-col"><h5>Shop</h5><a>New In</a><a>Women</a><a>Men</a><a>Sale</a></div>
        <div class="footer-col"><h5>Customer Care</h5><a>Shipping & Returns</a><a>Size Guide</a><a>Track Order</a></div>
        <div class="footer-col"><h5>Company</h5><a>About</a><a>Sustainability</a><a>Careers</a></div>
        <div class="footer-col"><h5>Payments</h5><a>Visa · Mastercard · Amex</a><a>PayPal · Apple Pay</a></div>
      </div>
      <div class="footer-bottom">
        <span>NOVA — a demo storefront built for ORIGENNT client presentations.</span>
        <span>© 2026 NOVA. All rights reserved.</span>
      </div>
    </div>
  </footer>`;
}
