/* Prototype builder data + HTML template, copied verbatim from the old web_digital.html inline script. */

type Palette = Record<
  "bg" | "fg" | "accent" | "accent2" | "navBg" | "navFg" | "heroBg" | "heroFg" | "cardBg" | "footBg" | "footFg",
  string
>;
type Biz = {
  name: string;
  tagline: string;
  emphasis: string;
  sub: string;
  services: { icon: string; t: string; d: string }[];
  stats: string[];
};

export const PALETTES: Record<string, Palette> = {
  crimson: {
    bg: "#ffffff",
    fg: "#0d0d0d",
    accent: "#CC2229",
    accent2: "#c9a84c",
    navBg: "#0d0d0d",
    navFg: "#ffffff",
    heroBg: "#0d0d0d",
    heroFg: "#ffffff",
    cardBg: "#f7f6f4",
    footBg: "#0d0d0d",
    footFg: "#ffffff",
  },
  navy: {
    bg: "#ffffff",
    fg: "#1a2744",
    accent: "#c9a84c",
    accent2: "#1a2744",
    navBg: "#1a2744",
    navFg: "#ffffff",
    heroBg: "#1a2744",
    heroFg: "#ffffff",
    cardBg: "#f5f6fa",
    footBg: "#1a2744",
    footFg: "#ffffff",
  },
  teal: {
    bg: "#f0faf8",
    fg: "#0d3d35",
    accent: "#0d6b5e",
    accent2: "#e07b20",
    navBg: "#0d6b5e",
    navFg: "#ffffff",
    heroBg: "#0d6b5e",
    heroFg: "#ffffff",
    cardBg: "#ffffff",
    footBg: "#0d3d35",
    footFg: "#ffffff",
  },
  midnight: {
    bg: "#060818",
    fg: "#e0e0ff",
    accent: "#6366f1",
    accent2: "#a855f7",
    navBg: "#060818",
    navFg: "#e0e0ff",
    heroBg: "#0c0f2e",
    heroFg: "#ffffff",
    cardBg: "#0d1030",
    footBg: "#060818",
    footFg: "#888",
  },
  warm: {
    bg: "#fdf6ee",
    fg: "#2d2d2d",
    accent: "#b5651d",
    accent2: "#5c4a2a",
    navBg: "#fdf6ee",
    navFg: "#2d2d2d",
    heroBg: "#f5e8d0",
    heroFg: "#2d2d2d",
    cardBg: "#ffffff",
    footBg: "#2d2d2d",
    footFg: "#fdf6ee",
  },
  mono: {
    bg: "#ffffff",
    fg: "#1a1a1a",
    accent: "#1a1a1a",
    accent2: "#555",
    navBg: "#1a1a1a",
    navFg: "#ffffff",
    heroBg: "#1a1a1a",
    heroFg: "#ffffff",
    cardBg: "#f9f9f9",
    footBg: "#1a1a1a",
    footFg: "#fff",
  },
};

export const BIZ_CONTENT: Record<string, Biz> = {
  corporate: {
    name: "Acme Consulting",
    tagline: "Strategic Advisory for",
    emphasis: "Modern Businesses",
    sub: "We help organisations unlock growth through data-driven strategy, operational excellence, and digital transformation.",
    services: [
      {
        icon: "🎯",
        t: "Strategy Advisory",
        d: "Growth planning, market entry, and competitive positioning for ambitious businesses.",
      },
      {
        icon: "📊",
        t: "Financial Consulting",
        d: "CFO services, financial modelling, and fundraising strategy for scale-ups.",
      },
      {
        icon: "🤝",
        t: "Operations Management",
        d: "End-to-end operational review, efficiency programmes, and change management.",
      },
    ],
    stats: ["12+ Years", "180+ Clients", "₹2,400Cr AUM", "94% Retention"],
  },
  ecommerce: {
    name: "Artisan Store",
    tagline: "Premium Products for",
    emphasis: "Discerning Customers",
    sub: "Handcrafted, ethically sourced, and delivered with care. Shop our curated collection of artisan goods from across India.",
    services: [
      {
        icon: "🛒",
        t: "Free Shipping ₹499+",
        d: "Fast delivery across India. Free returns within 30 days, no questions asked.",
      },
      { icon: "🔐", t: "Secure Checkout", d: "Razorpay, UPI, cards, and net banking. Your data stays safe, always." },
      { icon: "💎", t: "Verified Artisans", d: "Every product is sourced directly from verified craft communities." },
    ],
    stats: ["2,400+ Products", "48hr Dispatch", "4.8★ Rating", "30-Day Returns"],
  },
  hospitality: {
    name: "The Grand Table",
    tagline: "Extraordinary Dining in",
    emphasis: "Every Season",
    sub: "Award-winning cuisine, intimate atmosphere, and impeccable service. A culinary journey crafted by Executive Chef Arjun Mehta.",
    services: [
      { icon: "🍽", t: "À La Carte", d: "Seasonal menus featuring the finest local and imported ingredients." },
      { icon: "🎉", t: "Private Events", d: "Corporate dinners, weddings, and celebrations for 10 to 500 guests." },
      { icon: "🍷", t: "Wine Programme", d: "Curated list of 280+ labels. Our sommelier is always on hand." },
    ],
    stats: ["Est. 2012", "280+ Wines", "3 Michelin ★★★", "Open 7 Days"],
  },
  healthcare: {
    name: "Vitality Clinic",
    tagline: "Advanced Healthcare for",
    emphasis: "Healthier Lives",
    sub: "Comprehensive diagnostic, preventive, and therapeutic care delivered by specialists with over 20 years of combined experience.",
    services: [
      { icon: "🩺", t: "General Medicine", d: "Comprehensive consultations, health check-ups, and preventive care." },
      { icon: "🧬", t: "Diagnostics", d: "Full-body scans, blood panels, and advanced diagnostic imaging." },
      { icon: "💊", t: "Specialist Care", d: "Cardiology, orthopaedics, dermatology, and 12 more specialties." },
    ],
    stats: ["20,000+ Patients", "18 Specialties", "48hr Reports", "NABH Accredited"],
  },
  saas: {
    name: "FlowSync",
    tagline: "Automate Your Business with",
    emphasis: "AI-Powered Workflows",
    sub: "Connect your tools, automate your operations, and get your team focused on work that actually matters. No code needed.",
    services: [
      { icon: "⚡", t: "Workflow Automation", d: "Build complex automation flows in minutes with our visual editor." },
      { icon: "🔗", t: "200+ Integrations", d: "Connect Slack, Notion, Salesforce, and hundreds of other tools." },
      {
        icon: "📈",
        t: "Real-time Analytics",
        d: "Dashboards, alerts, and insights that keep you ahead of every bottleneck.",
      },
    ],
    stats: ["2M+ Workflows", "99.9% Uptime", "200+ Integrations", "SOC2 Compliant"],
  },
  luxury: {
    name: "Maison Lumière",
    tagline: "Timeless Luxury for",
    emphasis: "Extraordinary Moments",
    sub: "Founded in Geneva in 1987. Each piece is a testament to generations of mastery — crafted from the finest materials, for those who know.",
    services: [
      { icon: "💎", t: "Fine Jewellery", d: "Bespoke collections in 18k gold, platinum, and conflict-free diamonds." },
      { icon: "⌚", t: "Timepieces", d: "Exclusively curated selection of Swiss complications and limited editions." },
      { icon: "🎁", t: "Private Concierge", d: "White-glove styling consultation, gifting, and after-care service." },
    ],
    stats: ["Since 1987", "37 Countries", "Bespoke Orders", "Lifetime Care"],
  },
};

export const SECTION_LABELS: Record<string, string> = {
  hero: "Hero",
  about: "About",
  services: "Services",
  portfolio: "Portfolio",
  team: "Team",
  testimonials: "Testimonials",
  pricing: "Pricing",
  blog: "Blog",
  contact: "Contact",
};

export type BuilderState = { biztype: string | null; style: string | null; palette: string | null; sections: string[] };

/** buildPrototype() without the DOM writes: returns the #protoCanvas and #protoLegend HTML. */
export function buildPrototypeHtml(builderState: BuilderState): { html: string; legend: string } {
  const p = PALETTES[builderState.palette ?? ""] || PALETTES.crimson!;
  const biz = BIZ_CONTENT[builderState.biztype ?? ""] || BIZ_CONTENT.corporate!;
  const style = builderState.style || "modern";
  const sections = builderState.sections;

  let html = `<div style="font-family:'Outfit',sans-serif;color:${p.fg};background:${p.bg};">`;

  // NAV
  html += `<div class="ps-nav" style="background:${p.navBg};color:${p.navFg};">
    <div class="ps-logo">${biz.name}</div>
    <div class="ps-nav-links">
      <span class="ps-nav-link" style="color:${p.navFg};opacity:.6;">Home</span>
      <span class="ps-nav-link" style="color:${p.navFg};opacity:.6;">About</span>
      <span class="ps-nav-link" style="color:${p.navFg};opacity:.6;">Services</span>
      <span class="ps-nav-link" style="color:${p.navFg};opacity:.6;">Contact</span>
    </div>
    <div class="ps-hero-btn" style="background:${p.accent};color:#fff;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:8px 16px;">Get Started</div>
  </div>`;

  // HERO
  if (sections.includes("hero")) {
    const heroBg = style === "minimal" ? p.cardBg : p.heroBg;
    const heroFg = style === "minimal" ? p.fg : p.heroFg;
    html += `<div class="ps-hero" style="background:${heroBg};color:${heroFg};min-height:${style === "bold" ? "220px" : "180px"};position:relative;overflow:hidden;">
      ${style === "bold" ? `<div style="position:absolute;inset:0;background:url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=60&fit=crop') center/cover;opacity:.08;"></div>` : ""}
      <div style="position:relative;z-index:1;">
        <div class="ps-hero-tag" style="color:${p.accent};">— ${biz.name}</div>
        <div class="ps-hero-h" style="color:${heroFg};">${biz.tagline}<br><em style="color:${p.accent};">${biz.emphasis}</em></div>
        <div class="ps-hero-sub" style="color:${heroFg};opacity:.65;">${biz.sub}</div>
        <div class="ps-hero-btn" style="background:${p.accent};color:#fff;">Get Started →</div>
      </div>
    </div>`;
  }

  // STATS BAR
  html += `<div class="ps-stats-row" style="background:${p.accent};">
    ${biz.stats.map((s) => `<div class="ps-stat"><div class="ps-stat-n" style="color:#fff;">${s}</div></div>`).join("")}
  </div>`;

  // ABOUT
  if (sections.includes("about")) {
    html += `<div class="ps-block" style="background:${p.bg};display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center;">
      <div>
        <div class="ps-section-label" style="color:${p.accent};">About Us</div>
        <div class="ps-section-h" style="color:${p.fg};">We build trust through<br><em style="color:${p.accent};">results, not promises.</em></div>
        <p style="font-size:12px;opacity:.6;line-height:1.8;margin-top:8px;">${biz.sub}</p>
      </div>
      <div style="background:url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=70&fit=crop') center/cover;height:160px;border-radius:2px;"></div>
    </div>`;
  }

  // SERVICES
  if (sections.includes("services")) {
    html += `<div class="ps-block" style="background:${p.cardBg};">
      <div style="text-align:center;margin-bottom:20px;">
        <div class="ps-section-label" style="color:${p.accent};">Our Services</div>
        <div class="ps-section-h" style="color:${p.fg};">What we do <em style="color:${p.accent};">best.</em></div>
      </div>
      <div class="ps-grid3">
        ${biz.services
          .map(
            (s) => `<div class="ps-card" style="background:${p.bg};border:1px solid rgba(0,0,0,.06);">
          <div class="ps-card-icon">${s.icon}</div>
          <div class="ps-card-title" style="color:${p.fg};">${s.t}</div>
          <div class="ps-card-body" style="color:${p.fg};">${s.d}</div>
        </div>`,
          )
          .join("")}
      </div>
    </div>`;
  }

  // PORTFOLIO
  if (sections.includes("portfolio")) {
    html += `<div class="ps-block" style="background:${p.bg};">
      <div class="ps-section-label" style="color:${p.accent};">Our Work</div>
      <div class="ps-section-h" style="color:${p.fg};">Selected <em style="color:${p.accent};">projects.</em></div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:16px;">
        <div style="aspect-ratio:16/9;background:url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=60&fit=crop') center/cover;"></div>
        <div style="aspect-ratio:16/9;background:url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=60&fit=crop') center/cover;"></div>
        <div style="aspect-ratio:16/9;background:url('https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&q=60&fit=crop') center/cover;"></div>
      </div>
    </div>`;
  }

  // TESTIMONIALS
  if (sections.includes("testimonials")) {
    html += `<div class="ps-testimonial" style="background:${p.heroBg};">
      <div class="ps-quote" style="color:${p.heroFg};">"Working with this team transformed our business completely. Results were visible within the first month — we wouldn't look anywhere else."</div>
      <div class="ps-quote-attr" style="color:${p.heroFg};opacity:.5;">— Managing Director, Leading Industry Co.</div>
    </div>`;
  }

  // TEAM
  if (sections.includes("team")) {
    const teamPhotos = [
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=70&fit=crop&crop=faces",
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=70&fit=crop&crop=faces",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=70&fit=crop&crop=faces",
    ];
    html += `<div class="ps-block" style="background:${p.cardBg};">
      <div style="text-align:center;margin-bottom:16px;">
        <div class="ps-section-label" style="color:${p.accent};">Our Team</div>
        <div class="ps-section-h" style="color:${p.fg};">The people behind <em style="color:${p.accent};">the work.</em></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
        ${teamPhotos
          .map(
            (ph, i) => `<div style="text-align:center;">
          <div style="width:64px;height:64px;border-radius:50%;background:url('${ph}') center/cover;margin:0 auto 8px;"></div>
          <div style="font-size:12px;font-weight:600;color:${p.fg};">${["Rajesh Kumar", "Priya Sharma", "Arjun Mehta"][i]}</div>
          <div style="font-size:10px;opacity:.5;color:${p.fg};">${["Chief Executive", "Operations Lead", "Strategy Director"][i]}</div>
        </div>`,
          )
          .join("")}
      </div>
    </div>`;
  }

  // PRICING
  if (sections.includes("pricing")) {
    html += `<div class="ps-block" style="background:${p.bg};">
      <div style="text-align:center;margin-bottom:16px;">
        <div class="ps-section-label" style="color:${p.accent};">Pricing</div>
        <div class="ps-section-h" style="color:${p.fg};">Simple, <em style="color:${p.accent};">transparent</em> pricing.</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
        ${[
          ["Starter", "₹9,999/mo", "Core features"],
          ["Growth", "₹19,999/mo", "Everything + more"],
          ["Enterprise", "Custom", "Dedicated support"],
        ]
          .map(
            (
              pl,
              i,
            ) => `<div style="background:${i === 1 ? p.accent : p.cardBg};padding:20px;text-align:center;border:1px solid rgba(0,0,0,.06);">
          <div style="font-size:11px;font-weight:600;color:${i === 1 ? "#fff" : p.fg};margin-bottom:4px;">${pl[0]}</div>
          <div style="font-family:'Libre Baskerville',serif;font-size:18px;font-weight:700;color:${i === 1 ? "#fff" : p.fg};">${pl[1]}</div>
          <div style="font-size:10px;opacity:.6;color:${i === 1 ? "#fff" : p.fg};margin-top:6px;">${pl[2]}</div>
        </div>`,
          )
          .join("")}
      </div>
    </div>`;
  }

  // BLOG
  if (sections.includes("blog")) {
    html += `<div class="ps-block" style="background:${p.cardBg};">
      <div class="ps-section-label" style="color:${p.accent};">Latest Insights</div>
      <div class="ps-section-h" style="color:${p.fg};">From our <em style="color:${p.accent};">blog.</em></div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:14px;">
        ${[
          ["How We Helped a Client 3× Their Leads", "2 min read"],
          ["Why Strategy Comes Before Design", "4 min read"],
          ["The Real Cost of Cheap Web Design", "3 min read"],
        ]
          .map(
            (b) => `<div style="background:${p.bg};padding:14px;">
          <div style="font-size:11px;font-weight:600;color:${p.fg};margin-bottom:4px;">${b[0]}</div>
          <div style="font-size:9px;opacity:.4;color:${p.fg};">${b[1]}</div>
        </div>`,
          )
          .join("")}
      </div>
    </div>`;
  }

  // CONTACT
  if (sections.includes("contact")) {
    html += `<div class="ps-block" style="background:${p.heroBg};color:${p.heroFg};text-align:center;">
      <div class="ps-section-label" style="color:${p.accent};">Get In Touch</div>
      <div class="ps-section-h" style="color:${p.heroFg};">Ready to <em style="color:${p.accent};">start?</em></div>
      <p style="font-size:12px;opacity:.5;color:${p.heroFg};margin:8px 0 16px;">Contact us today and get a free 30-minute strategy call — no commitment required.</p>
      <div class="ps-hero-btn" style="background:${p.accent};color:#fff;display:inline-block;">Send a Message →</div>
    </div>`;
  }

  // FOOTER
  html += `<div class="ps-footer" style="background:${p.footBg};color:${p.footFg};">
    <div class="ps-footer-logo">${biz.name}</div>
    <div class="ps-footer-links">
      <span class="ps-footer-link" style="color:${p.footFg};">Privacy</span>
      <span class="ps-footer-link" style="color:${p.footFg};">Terms</span>
      <span class="ps-footer-link" style="color:${p.footFg};">Contact</span>
    </div>
  </div>`;

  html += "</div>";

  // Legend
  const legend = sections.map((s) => `<div class="pl-item">${SECTION_LABELS[s]}</div>`).join("");
  return { html, legend };
}
