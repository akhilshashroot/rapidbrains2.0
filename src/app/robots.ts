import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Crawling stays allowed: a crawler that is blocked here never sees the pages' noindex.
  if (!siteConfig.indexable) return { rules: { userAgent: "*", allow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: ["", "/guides", "/knowledge-base"].map((folder) => `${siteConfig.url}${folder}/sitemap.xml`),
  };
}
