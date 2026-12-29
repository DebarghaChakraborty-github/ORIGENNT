/**
 * Single source of truth for URLs during the migration.
 *
 * `legacyRoutes` maps every old HTML file to its new clean URL (section 6 of docs/MIGRATION_PLAN.md,
 * plus the decisions recorded in docs/MIGRATION_LOG.md). It is used by:
 *   - scripts/port-legacy-html.mjs (rewrites links while converting markup)
 *   - next.config.ts redirects from the old *.html URLs (Phase 6)
 * Pages not migrated yet 404 on localhost until their phase lands.
 *
 * Plain TS with no imports so Node can load it directly from the .mjs scripts.
 */
export const legacyRoutes = {
  "index.html": "/",
  // Phase 2
  "about.html": "/about",
  "services.html": "/services",
  "strategy.html": "/strategy",
  "our-approach.html": "/our-approach",
  "organizational-design.html": "/organizational-design",
  "privacy-policy.html": "/privacy-policy",
  "terms-of-use.html": "/terms-of-use",
  "insights.html": "/insights",
  "insight.html": "/insight", // decision 2026-11-20: keep both insights pages
  "management-c.html": "/what-is-management-consulting",
  // Phase 3
  "talent-acquisition.html": "/talent-acquisition",
  "executive-search.html": "/executive-search",
  "payroll-compliance.html": "/payroll-compliance",
  "hr-analytics.html": "/hr-analytics",
  "learning-development.html": "/learning-development",
  "change-management.html": "/change-management",
  "audit-solutions.html": "/audit-solutions",
  "services-for-business.html": "/services-for-business",
  "internship.html": "/internship",
  "campus.html": "/campus",
  "campus-ambassador.html": "/campus-ambassador",
  "growth.html": "/growth",
  "growth_v2.html": "/growth-v2", // D7: every page kept; prune later
  "business-registration.html": "/business-registration",
  "growth-leak-audit.html": "/growth-leak-audit",
  "management-consulting_.html": "/management-consulting",
  "management-consulting.html": "/management-consulting", // never existed; 12 old links pointed here
  "affiliate.html": "/affiliate",
  "contact.html": "/contact",
  "web_digital.html": "/web-digital",
  "web_digital_v2.html": "/web-digital-v2", // D7: every page kept; prune later
  // Phase 4
  "careers.html": "/careers",
  "origennt_partner_program.html": "/partner-program",
  "gci.html": "/global-consulting-index",
  "founders_circle.html": "/founders-circle",
  "enquiry.html": "/enquiry",
  "contact_us.html": "/contact-us",
  "studio.html": "/studio",
  "brand-book.html": "/brand-book",
  // Phase 5: offers moved into this app. launchpad.origennt.com and hr.origennt.com are their own apps
  // (web-launchpad/, web-hr/, D13) and keep their old URLs.
  "offers/index.html": "/offers",
} as const;

/**
 * Phase 6 (decision D19): links that already pointed at files that never existed on the old site (typos or
 * planned pages, see MIGRATION_LOG §6) now redirect permanently to the obvious existing page. The pages' links
 * themselves stay as they were (D7).
 */
export const deadLinkRedirects: Record<string, string> = {
  "/origennt-growth.html": "/growth",
  "/proprietorship-registration.html": "/business-registration",
  "/consulting-services.html": "/services",
  "/services-for-businesses.html": "/services-for-business",
  "/web-digital-services.html": "/web-digital-v2", // old pages only ever linked to web_digital_v2.html
  "/web-digital-services": "/web-digital-v2",
  "/approach.html": "/our-approach",
  "/terms.html": "/terms-of-use",
  "/affiliates.html": "/affiliate",
  // Dead addresses Google still had (Search Console 404 report, 2026-12-29)
  "/campus-ambassador-program": "/campus-ambassador",
  "/book-a-1-to-1.html": "/book-a-meeting",
  "/services/executive-search.html": "/executive-search",
  "/mission.html": "/about",
  "/one_to_one.html": "/book-a-meeting", // the 1:1 booking page got a cleaner address
};

export type LegacyFile = keyof typeof legacyRoutes;

/** Resolve an old relative/absolute link ("services/strategy.html", "../about.html#x", "https://origennt.com/gci.html"). */
export function resolveLegacyHref(href: string): string | null {
  const abs = href.match(/^https?:\/\/(?:www\.)?origennt\.com\/?(.*)$/i);
  if (!abs && /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) return null; // external, mailto:, tel:, hash
  const rest = abs ? abs[1] : href;
  const [pathAndQuery, hash = ""] = rest.split("#");
  const path = (pathAndQuery ?? "")
    .split("?")[0]!
    .replace(/^(\.\.?\/)+/, "")
    .replace(/^\/+/, "")
    .replace(/^services\//, "");
  const suffix = hash ? `#${hash}` : "";
  if (path === "") return `/${suffix}`;
  if (path in legacyRoutes) return legacyRoutes[path as LegacyFile] + suffix;
  return null;
}

/** Named routes used in components. */
export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  ourApproach: "/our-approach",
  insights: "/insights",
  careers: "/careers",
  contact: "/contact",
  contactUs: "/contact-us",
  enquiry: "/enquiry",
  bookMeeting: "/book-a-meeting", // plain HTML page: public/book-a-meeting.html (rewrite in next.config.ts)
  globalConsultingIndex: "/global-consulting-index",
  partnerProgram: "/partner-program",
  offers: "/offers/",
  privacyPolicy: "/privacy-policy",
  termsOfUse: "/terms-of-use",
} as const;

/** Hash link to a homepage section that works from any page (e.g. "/#services"). */
export const homeSection = (id: string) => `/#${id}`;
