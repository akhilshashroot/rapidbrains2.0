import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { articlePath } from "@/lib/knowledge-base";
import { getKnowledgeBase } from "@/lib/knowledge-base.server";

// Its own sitemap, so that it can follow the CRM while the main one is made with the site.
export const dynamic = "force-static";
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { articles } = await getKnowledgeBase();
  return [
    { url: `${siteConfig.url}/knowledge-base/`, changeFrequency: "weekly", priority: 0.7 },
    ...articles.map(({ slug, updated_on }) => ({
      url: `${siteConfig.url}${articlePath(slug)}`,
      lastModified: updated_on,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
