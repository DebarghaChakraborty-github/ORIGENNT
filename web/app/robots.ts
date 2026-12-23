import type { MetadataRoute } from "next";

/** /robots.txt — same rules as the old robots.txt (allow everything, point at the sitemap). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://origennt.com/sitemap.xml",
  };
}
