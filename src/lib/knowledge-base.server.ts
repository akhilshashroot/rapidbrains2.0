import "server-only";
import savedCopy from "@/content/knowledge-base.json";
import { crmContent } from "@/lib/crm-content";
import type { Topic } from "@/lib/knowledge-base";

export type ArticleBlock =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "note"; text: string }
  | { type: "facts"; items: { label: string; value: string }[] }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "table"; columns: string[]; rows: string[][] };

/** An article with a page of its own at /knowledge-base/<slug>/. */
export type Article = {
  slug: string;
  title: string;
  /** Code of its topic. */
  topic: string;
  intro: string;
  read_minutes: number | null;
  updated_on: string;
  summary: string;
  blocks: ArticleBlock[];
  /** Without an address: "coming soon". */
  related: { title: string; url: string }[];
  /** The box at the end. Without a title there is none; an older CRM backend does not send it. */
  cta?: { title: string; text: string; button_label: string; button_url: string; link_label: string; link_url: string };
  seo_title: string;
  seo_description: string;
};

/** The knowledge base as edited in the CRM (RapidBrains, Insights, KB). */
export type KnowledgeBase = {
  header: { title: string; intro: string; seo_title: string; seo_description: string };
  help: { title: string; links: { title: string; text: string; url: string }[] };
  topics: Topic[];
  articles: Article[];
};

const content = crmContent<KnowledgeBase>({
  name: "Knowledge base",
  path: "/public/rapidbrains/knowledge-base?with_content=true",
  savedCopy: savedCopy as KnowledgeBase,
});
export const loadKnowledgeBase = content.load;
export const getKnowledgeBase = content.get;
