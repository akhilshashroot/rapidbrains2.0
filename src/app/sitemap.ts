import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { SITE_PATHS } from "@/constants/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PATHS.map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
