import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { SITE_PATHS } from "@/constants/routes";
import { getPublishedPosts } from "@/lib/blog/api";
import { getHirePages } from "@/lib/hire/api";
import { absoluteUrl } from "@/lib/paths";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = SITE_PATHS.map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));

  // Posts written in Grow. A post with its own canonical elsewhere, or marked noindex, is left out.
  const posts: MetadataRoute.Sitemap = (await getPublishedPosts())
    .filter((p) => !p.noindex && !p.canonical_url)
    .map((p) => ({
      url: `${siteConfig.url}/blog/${p.slug}/`,
      lastModified: p.updated_at || p.published_at,
      changeFrequency: "monthly",
      priority: 0.7,
      images: p.hero_image_url ? [absoluteUrl(p.hero_image_url)] : undefined,
    }));

  // Hire pages written in Grow, with the same rule.
  const hirePages: MetadataRoute.Sitemap = (await getHirePages())
    .filter((p) => !p.noindex && !p.canonical_url)
    .map((p) => ({
      url: `${siteConfig.url}/hire/${p.slug}/`,
      lastModified: p.updated_at || p.published_at || undefined,
      changeFrequency: "monthly",
      priority: 0.8,
      images: p.content.hero.image.url ? [absoluteUrl(p.content.hero.image.url)] : undefined,
    }));

  return [...pages, ...posts, ...hirePages];
}
