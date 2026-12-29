import "server-only";
import savedCategories from "@/content/guide-categories.json";
import savedCopy from "@/content/guides.json";
import { crmContent } from "@/lib/crm-content";
import type { GuideCard, GuideCategory } from "@/lib/guides";

export type GuideBlock =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "facts"; items: { label: string; value: string }[] }
  | { type: "table"; columns: string[]; rows: string[][] }
  | { type: "faq"; items: { question: string; answer: string }[] };

/** A guide as written in the CRM (RapidBrains, Insights, Guides). */
export type Guide = GuideCard & {
  seo_title: string;
  seo_description: string;
  content: {
    intro: string;
    summary: string;
    chapters: { title: string; short_title: string; blocks: GuideBlock[] }[];
    cta: { title: string; text: string; link_label: string; link_url: string };
  };
};

const content = crmContent<Guide[]>({
  name: "Guides",
  path: "/public/rapidbrains/guides?with_content=true",
  savedCopy: savedCopy as Guide[],
});
const categories = crmContent<GuideCategory[]>({
  name: "Guide categories",
  path: "/public/rapidbrains/guides/categories",
  savedCopy: savedCategories,
});

export const loadGuides = () => Promise.all([content.load(), categories.load()]);
/** In the order of the website. */
export const getGuideCategories = categories.get;
/** Published guides, newest first, then the ones that are coming soon. */
export const getGuides = content.get;

/** Guides with a page of their own at /guides/<slug>/. */
export const hasPage = (guide: Guide) => guide.available && !guide.link_url;

/** Only what the cards need, so that the text of every guide is not sent to the browser. */
export function toCard(guide: Guide): GuideCard {
  const { slug, title, description, category, category_name, family, read_minutes } = guide;
  const { link_url, featured, updated_on, available, chapters } = guide;
  return {
    slug, title, description, category, category_name, family, read_minutes,
    link_url, featured, updated_on, available, chapters,
  };
}
