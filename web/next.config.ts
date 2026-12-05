import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
