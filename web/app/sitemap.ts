import type { MetadataRoute } from "next";
import { legacyRoutes } from "@/lib/routes";

/**
 * /sitemap.xml, generated from the real routes (Phase 6; replaces the old hand-written sitemap.xml, which listed
 * ~130 URLs of which only ~15 existed). Every migrated page = every target in legacyRoutes, once each.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...new Set(Object.values(legacyRoutes))].sort();
  return routes.map((route) => ({
    url: route === "/" ? "https://origennt.com/" : `https://origennt.com${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
