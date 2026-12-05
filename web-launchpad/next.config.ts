import type { NextConfig } from "next";

// Response headers of the old launchpad/vercel.json, unchanged. (cleanUrls: /index.html → / below.)
const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
const dayCache = [{ key: "Cache-Control", value: "public, max-age=86400" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  async headers() {
    return [
      { source: "/:path*", headers: security },
      { source: "/og-image.png", headers: dayCache },
      { source: "/favicon.png", headers: dayCache },
      // The unsubscribe page sets no-referrer itself (old reminder-optout.js); later rules win, so restate it.
      { source: "/api/reminder-optout", headers: [{ key: "Referrer-Policy", value: "no-referrer" }] },
    ];
  },
  async redirects() {
    // Old project had "cleanUrls": true, which sends /index.html to / permanently.
    return [{ source: "/index.html", destination: "/", permanent: true }];
  },
};

export default nextConfig;
