import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/guides.css";
import "@/styles/site/guide.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryFooter from "@/components/sections/guides/category-footer";
import GuideArticle from "@/components/sections/guides/guide-article";
import GuideBrowser from "@/components/sections/guides/guide-browser";
import { linkTarget, plainText } from "@/lib/blog/inline";
import { guidePath } from "@/lib/guides";
import { getGuideCategories, getGuides, hasPage, toCard, type Guide } from "@/lib/guides.server";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * A guide, or the page of a category. Rebuilt at once after an edit in the CRM
 * (src/app/api/refresh), and every 5 minutes in case that call is missed. A guide or category
 * added after the build is made on its first visit; a static export only has those of its build.
 */
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const [categories, guides] = await Promise.all([getGuideCategories(), getGuides()]);
  return [...categories, ...guides.filter(hasPage)].map(({ slug }) => ({ slug }));
}

const findCategory = async (slug: string) =>
  (await getGuideCategories()).find((category) => category.slug === slug);
const findGuide = async (slug: string) => (await getGuides()).find((guide) => guide.slug === slug && hasPage(guide));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await findCategory(slug);
  if (category) {
    return pageMetadata({
      title: `${category.name} | RapidBrains Guides`,
      description: category.description,
      path: guidePath(slug),
    });
  }
  const guide = await findGuide(slug);
  if (!guide) return { title: "Not found", robots: { index: false, follow: false } };
  return pageMetadata({
    title: guide.seo_title || `${guide.title} | RapidBrains`,
    description: guide.seo_description || guide.description,
    path: guidePath(slug),
    type: "article",
  });
}

const HOME = { name: "Home", path: "/" };
const GUIDES = { name: "Guides", path: "/guides/" };

function faqData({ content }: Guide) {
  const questions = content.chapters.flatMap(({ blocks }) =>
    blocks.flatMap((block) => (block.type === "faq" ? block.items : [])),
  );
  if (!questions.length) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: plainText(answer) },
      })),
    },
  ];
}

export default async function GuideOrCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await findCategory(slug);

  if (category) {
    const categories = await getGuideCategories();
    const guides = (await getGuides()).map(toCard);
    const service = linkTarget(category.service_url);
    const trail = [HOME, GUIDES, { name: category.name }];
    return (
      <GuidePageFrame trail={trail}>
        <GuideBrowser
          guides={guides}
          categories={categories}
          category={category}
          intro={
            <>
              <Breadcrumbs trail={trail} />
              <h1>{category.heading || `${category.name}.`}</h1>
              <p className="gh-lede">
                {category.description}
                {service && (
                  <>
                    {" "}
                    Related service:{" "}
                    <a href={service.href} style={{ color: "#111114" }}>
                      {category.service_name}
                    </a>
                    .
                  </>
                )}
              </p>
            </>
          }
        />
        <CategoryFooter guides={guides} categories={categories} current={slug} />
      </GuidePageFrame>
    );
  }

  const guide = await findGuide(slug);
  if (!guide) notFound();
  const parent = await findCategory(guide.category);
  const trail = [
    HOME,
    GUIDES,
    ...(parent ? [{ name: parent.name, path: guidePath(parent.slug) }] : []),
    { name: guide.title.split(":")[0] },
  ];
  return (
    <GuidePageFrame trail={trail} data={faqData(guide)}>
      <GuideArticle guide={guide} kicker={parent?.kicker || "Guide"} trail={trail} />
    </GuidePageFrame>
  );
}
