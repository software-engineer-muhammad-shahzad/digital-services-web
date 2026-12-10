import type { MetadataRoute } from "next";
import { allRoutes, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}`, priority: path === "/" ? 1 : 0.7 }));
}
