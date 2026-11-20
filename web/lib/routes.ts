/**
 * Old static URLs → new Next.js routes (section 6 of docs/MIGRATION_PLAN.md).
 * Internal links go through this map so the Step 0 URL decisions only need changing here.
 * Routes for pages that are not migrated yet will 404 on localhost until their phase lands.
 */
export const routes = {
  home: "/",
  about: "/about",
  careers: "/careers",
  contactUs: "/contact-us",
  enquiry: "/enquiry",
  globalConsultingIndex: "/global-consulting-index",
  partnerProgram: "/partner-program",
  offers: "/offers/",
  privacyPolicy: "/privacy-policy",
  termsOfUse: "/terms-of-use",
} as const;

/** Hash link to a homepage section that works from any page (e.g. "/#services"). */
export const homeSection = (id: string) => `/#${id}`;
