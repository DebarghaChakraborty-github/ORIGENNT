import type { MetadataRoute } from "next";
import { legacyRoutes, routes as namedRoutes } from "@/lib/routes";

/**
 * /sitemap.xml, generated from the real routes (Phase 6; replaces the old hand-written sitemap.xml, which listed
 * ~130 URLs of which only ~15 existed). Every migrated page = every target in legacyRoutes, once each, plus the 1:1 booking page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...new Set<string>([...Object.values(legacyRoutes), namedRoutes.bookMeeting])].sort();
  return routes.map((route) => ({
    url: route === "/" ? "https://origennt.com/" : `https://origennt.com${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
