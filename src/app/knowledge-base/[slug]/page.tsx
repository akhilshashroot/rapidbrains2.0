import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/guide.css";
import "@/styles/site/knowledge-base-article.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleBlockView from "@/components/sections/knowledge-base/article-block";
import ArticleFeedback from "@/components/sections/knowledge-base/article-feedback";
import OptionalLink from "@/components/sections/knowledge-base/optional-link";
import { chapterIds } from "@/components/sections/guides/guide-article";
import GuideToc from "@/components/sections/guides/guide-toc";
import { Inline, linkTarget } from "@/lib/blog/inline";
import { articlePath, topicPath } from "@/lib/knowledge-base";
import { getKnowledgeBase } from "@/lib/knowledge-base.server";
import { pageMetadata } from "@/lib/page-metadata";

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
  const topic = (await getKnowledgeBase()).topics.find(({ code }) => code === article.topic);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Knowledge Base", path: "/knowledge-base/" },
    ...(topic ? [{ name: topic.name, path: topicPath(topic) }] : []),
    { name: article.title },
  ];
  const facts = [
    topic && `For ${topic.audience}`,
    article.read_minutes && `${article.read_minutes} min read`,
    `Updated ${month(article.updated_on)}`,
  ].filter(Boolean);
  const { summary, blocks, related, cta } = article;
  const headings = blocks.flatMap((block, i) => (block.type === "heading" ? [{ block: i, title: block.text }] : []));
  const ids = chapterIds(headings.map(({ title }) => title));
  const entries = [
    ...(summary ? [{ id: "short", title: "In short" }] : []),
    ...headings.map(({ title }, i) => ({ id: ids[i], title })),
  ];
  const button = cta?.button_label ? linkTarget(cta.button_url) : null;
  const link = cta?.link_label ? linkTarget(cta.link_url) : null;

  return (
    <GuidePageFrame trail={trail} current={[35]}>
      <section className="rb-hg gd-hero">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <div className="gd-kick">
            <b>Help article</b>
            {facts.map((fact, i) => (
              <span key={i}>{fact}</span>
            ))}
          </div>
          <h1>{article.title}</h1>
          <p className="gd-lede">{article.intro}</p>
        </div>
      </section>
      <section className="gd-sec">
        <div className="wrap gd-wrap">
          <GuideToc entries={entries} title="In this article" />
          <article className="gd-body">
            {summary && (
              <>
                <h2 id="short">In short</h2>
                <div className="gd-tldr">
                  <b>The short version</b>
                  <Inline text={summary} />
                </div>
              </>
            )}
            {blocks.map((block, i) => (
              <ArticleBlockView key={i} block={block} id={ids[headings.findIndex((heading) => heading.block === i)]} />
            ))}
            {cta?.title && (
              <div className="gd-cta">
                <h3>{cta.title}</h3>
                {cta.text && <p>{cta.text}</p>}
                {button && <a href={button.href}>{cta.button_label}</a>}
                {link && (
                  <a className="ghost" href={link.href}>
                    {cta.link_label}
                  </a>
                )}
              </div>
            )}
            <ArticleFeedback />
            {related.length > 0 && (
              <div className="gd-rel">
                <h3>Related</h3>
                {related.map(({ title, url }, i) => (
                  <OptionalLink key={i} url={url}>
                    {url ? title : `${title} (coming soon)`}
                  </OptionalLink>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>
    </GuidePageFrame>
  );
}
