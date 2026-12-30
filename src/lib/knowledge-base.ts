import { API_BASE_URL } from "@/lib/api";
import { linkTarget } from "@/lib/blog/inline";

/** Address of an article written in the CRM. */
export const articlePath = (slug: string) => `/knowledge-base/${slug}/`;

export type Audience = "companies" | "talent";

export type Topic = {
  /** Its anchor on the page is #t-<code>. */
  code: string;
  audience: Audience;
  name: string;
  description: string;
  icon: string;
  /** An article without an address is not written yet, and shown without a link. */
  articles: { title: string; url: string; popular: boolean }[];
};

export const topicPath = ({ code }: Topic) => `/knowledge-base/#t-${code}`;

/** The topics for companies and talent, in the order set in the CRM. For the browser. */
export async function fetchKnowledgeBase() {
  const response = await fetch(`${API_BASE_URL}/api/v1/public/rapidbrains/knowledge-base`);
  if (!response.ok) throw new Error(`Knowledge base: HTTP ${response.status}`);
  const topics: Topic[] = (await response.json()).topics;
  return topics.map((topic) => ({
    ...topic,
    articles: topic.articles.map((article) => ({ ...article, href: linkTarget(article.url)?.href ?? "" })),
  }));
}
