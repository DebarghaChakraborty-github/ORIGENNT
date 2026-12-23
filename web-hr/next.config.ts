import type { NextConfig } from "next";

// Headers of the old ORIGENNT-HR/vercel.json, unchanged, on the old URLs and the routes behind them.
const page = [
  { key: "Cache-Control", value: "no-store, max-age=0" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  async headers() {
    return [
      { source: "/", headers: page },
      { source: "/index.html", headers: page },
      { source: "/login", headers: page },
      { source: "/login.html", headers: page },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  async rewrites() {
    // The old file names keep working (login.js, index.js and the auth API use them): same pages, same URLs.
    return [
      { source: "/index.html", destination: "/" },
      { source: "/login.html", destination: "/login" },
    ];
  },
};

export default nextConfig;
