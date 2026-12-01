import type { NextConfig } from "next";

// Phase 5 sub-apps: response headers of the old launchpad/vercel.json and ORIGENNT-HR/vercel.json, applied to the
// merged routes and (for requests arriving on the old sub-domains, see proxy.ts) to everything on those hosts.
const launchpadSecurity = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
const dayCache = [{ key: "Cache-Control", value: "public, max-age=86400" }];
const hrPage = [
  { key: "Cache-Control", value: "no-store, max-age=0" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];
const launchpadHost = [{ type: "host" as const, value: "launchpad.origennt.com" }];
const hrHost = [{ type: "host" as const, value: "hr.origennt.com" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      { source: "/launchpad", headers: launchpadSecurity },
      { source: "/launchpad/:path*", headers: launchpadSecurity },
      { source: "/api/launchpad/:path*", headers: launchpadSecurity },
      { source: "/:path*", has: launchpadHost, headers: launchpadSecurity },
      { source: "/launchpad/og-image.png", headers: dayCache },
      { source: "/launchpad/favicon.png", headers: dayCache },
      { source: "/og-image.png", has: launchpadHost, headers: dayCache },
      { source: "/favicon.png", has: launchpadHost, headers: dayCache },
      { source: "/hr", headers: hrPage },
      { source: "/hr/login", headers: hrPage },
      { source: "/", has: hrHost, headers: hrPage },
      { source: "/index.html", has: hrHost, headers: hrPage },
      { source: "/login.html", has: hrHost, headers: hrPage },
      { source: "/api/hr", headers: [{ key: "Cache-Control", value: "no-store" }] },
      { source: "/api/hr/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
      { source: "/api/:path*", has: hrHost, headers: [{ key: "Cache-Control", value: "no-store" }] },
      // The unsubscribe page sets no-referrer itself (old reminder-optout.js); later rules win, so restate it here.
      { source: "/api/launchpad/reminder-optout", headers: [{ key: "Referrer-Policy", value: "no-referrer" }] },
      {
        source: "/api/reminder-optout",
        has: launchpadHost,
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ];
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
