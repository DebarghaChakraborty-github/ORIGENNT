import type { NextConfig } from "next";
import { deadLinkRedirects, legacyRoutes, routes } from "./lib/routes";

// Phase 6: every old URL (about.html, origennt_partner_program.html, offers/index.html, …) answers with a
// permanent 301 to its new clean URL (decision D4; the list is legacyRoutes in lib/routes.ts).
const legacyRedirects = Object.entries(legacyRoutes).map(([file, route]) => ({
  source: `/${file}`,
  destination: route,
  statusCode: 301 as const,
}));

// Phase 6 (D19): old links to pages that never existed → the obvious existing page (lib/routes.ts).
const deadLinks = Object.entries(deadLinkRedirects).map(([source, destination]) => ({
  source,
  destination,
  statusCode: 301 as const,
}));

// Phase 6: the security headers of the old launchpad/vercel.json, now site-wide (plan section 8). No page uses
// the camera, microphone or geolocation, and no page is meant to be shown inside another site's frame.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// The old site served LAUNCHPAD at /launchpad/ too; it now lives only on its own domain.
const launchpadRedirect = {
  source: "/launchpad/:path*",
  destination: "https://launchpad.origennt.com/",
  statusCode: 301 as const,
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [...legacyRedirects, ...deadLinks, launchpadRedirect];
  },
  // The 1:1 booking page is a plain HTML file in public/, served at its clean address.
  async rewrites() {
    return [{ source: routes.bookMeeting, destination: "/book-a-meeting.html" }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  experimental: {
    // Every page must load ONLY the CSS it imports. The ported pages refer to font families by name
    // ("Outfit", "Inter", …) and several old pages used those names WITHOUT loading the font (so the
    // browser fell back to a system font). Default chunking merged other pages' next/font @font-face
    // rules into shared chunks, which made those names resolve and changed how pages look (seen on
    // /affiliate). requestCost 0 = never ship CSS a route didn't import, at the price of a few more
    // CSS requests per page. See web/lib/fonts/README.md.
    cssChunking: { type: "graph", requestCost: 0 },
  },
};

export default nextConfig;
