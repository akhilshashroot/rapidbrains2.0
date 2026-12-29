import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { guidePath } from "@/lib/guides";
import { getGuideCategories, getGuides, hasPage } from "@/lib/guides.server";

// Its own sitemap, so that it can follow the CRM while the main one is made with the site.
export const dynamic = "force-static";
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${siteConfig.url}${path}`;
  const [categories, guides] = await Promise.all([getGuideCategories(), getGuides()]);
  return [
    { url: url("/guides/"), changeFrequency: "weekly", priority: 0.7 },
    ...categories.map(({ slug }) => ({
      url: url(guidePath(slug)),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...guides.filter(hasPage).map((guide) => ({
      url: url(guidePath(guide.slug)),
      lastModified: guide.updated_on,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
