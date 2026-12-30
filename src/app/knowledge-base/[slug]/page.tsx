import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/guides.css";
import "@/styles/site/knowledge-base-article.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import ArticleBlockView from "@/components/sections/knowledge-base/article-block";
import ArticleFeedback from "@/components/sections/knowledge-base/article-feedback";
import OptionalLink from "@/components/sections/knowledge-base/optional-link";
import { Inline } from "@/lib/blog/inline";
import { articlePath, topicPath } from "@/lib/knowledge-base";
import { getKnowledgeBase } from "@/lib/knowledge-base.server";
import { pageMetadata } from "@/lib/page-metadata";
import { href } from "@/lib/paths";

/**
 * A help article. Rebuilt like the knowledge base itself; one published after the build is made on its
 * first visit. A static export only has those of its build.
 */
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getKnowledgeBase()).articles.map(({ slug }) => ({ slug }));
}

const findArticle = async (slug: string) =>
  (await getKnowledgeBase()).articles.find((article) => article.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) return { title: "Not found", robots: { index: false, follow: false } };
  return pageMetadata({
    title: article.seo_title || `${article.title} | RapidBrains Knowledge Base`,
    description: article.seo_description || article.intro,
    path: articlePath(slug),
    type: "article",
  });
}

const month = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) notFound();
  // Its articles are listed next to the text.
  const topic = (await getKnowledgeBase()).topics.find(({ code }) => code === article.topic);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Knowledge base", path: "/knowledge-base/" },
    ...(topic ? [{ name: topic.name, path: topicPath(topic) }] : []),
    { name: article.title },
  ];
  const facts = [
    topic && `For ${topic.audience}`,
    article.read_minutes && `${article.read_minutes} min read`,
    `Updated ${month(article.updated_on)}`,
  ].filter(Boolean);

  return (
    <GuidePageFrame trail={trail} current={[35]}>
      <section className="rb-hg gh-hero">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <h1>{article.title}</h1>
          <p className="gh-lede">{article.intro}</p>
          <div className="kba-meta">
            {facts.map((fact, i) => (
              <Fragment key={i}>
                {i > 0 && <span>·</span>}
                <span>{fact}</span>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="kba">
          <aside className="kba-side" aria-label={topic ? `${topic.name} articles` : "Knowledge base"}>
            {topic && <small>{topic.name}</small>}
            {topic?.articles.map(({ title, url }, i) => (
              <OptionalLink key={i} url={url} current={url === articlePath(slug)} markSoon>
                {title}
              </OptionalLink>
            ))}
            <a href={href("/knowledge-base/")} style={{ marginTop: 14, borderLeftColor: "transparent" }}>
              ← All help topics
            </a>
          </aside>
          <article className="kba-body">
            {article.summary && (
              <div className="kba-sum">
                <b>In short</b>
                <Inline text={article.summary} />
              </div>
            )}
            {article.blocks.map((block, i) => (
              <ArticleBlockView key={i} block={block} />
            ))}
            <ArticleFeedback />
            {article.related.length > 0 && (
              <div className="kba-rel">
                <h2>Related</h2>
                {article.related.map(({ title, url }, i) => (
                  <OptionalLink key={i} url={url}>
                    {url ? title : `${title} (coming soon)`}
                  </OptionalLink>
                ))}
              </div>
            )}
          </article>
        </div>
      </div>
    </GuidePageFrame>
  );
}
