import { API_BASE_URL } from "@/lib/api";
import { href } from "@/lib/paths";

/** A guide as the cards need it. */
export type GuideCard = {
  slug: string;
  title: string;
  description: string;
  /** Slug of the category. */
  category: string;
  category_name: string;
  /** Role family of a hiring guide: "General", "Engineering", ... */
  family: string;
  read_minutes: number | null;
  /** The guide is part of another page, at this address. */
  link_url: string;
  featured: boolean;
  updated_on: string;
  /** False: "Coming soon". */
  available: boolean;
  chapters: string[];
};

/** A category as written in the CRM (RapidBrains, Insights, Guides, Categories). Texts can be empty, except name and description. */
export type GuideCategory = {
  slug: string;
  name: string;
  heading: string;
  description: string;
  /** In the empty search box. */
  search: string;
  /** Above the title of a guide. */
  kicker: string;
  service_name: string;
  service_url: string;
};

/** Its guides are also sorted by role family. */
export const HIRING = "hiring";

/** Address of a guide, or of a category page. */
export const guidePath = (slug: string) => `/guides/${slug}/`;

export function guideHref({ slug, link_url }: Pick<GuideCard, "slug" | "link_url">) {
  if (!link_url) return href(guidePath(slug));
  return link_url.startsWith("/") ? href(link_url) : link_url;
}

/** Published guides, newest first, then the ones that are coming soon. For the browser. */
export async function fetchGuides(): Promise<(GuideCard & { href: string })[]> {
  const response = await fetch(`${API_BASE_URL}/api/v1/public/rapidbrains/guides`);
  if (!response.ok) throw new Error(`Guides: HTTP ${response.status}`);
  const guides: GuideCard[] = await response.json();
  return guides.map((guide) => ({ ...guide, href: guideHref(guide) }));
}
