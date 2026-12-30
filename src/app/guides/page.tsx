import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/guides.css";
import FeaturedGuide from "@/components/sections/guides/featured-guide";
import GuideBrowser from "@/components/sections/guides/guide-browser";
import { getGuideCategories, getGuides, toCard } from "@/lib/guides.server";
import { pageMetadata } from "@/lib/page-metadata";

// Rebuilt at once after an edit in the CRM (src/app/api/refresh), and every 5 minutes in case that call is missed.
export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Guides: Hiring, Hiring Models, Global Employment & Remote Teams | RapidBrains",
  description: "Practical guides to hiring tech talent: how to hire by role and tech stack, choosing a hiring model, Employer of Record and payroll, and managing remote engineering teams.",
  path: "/guides/",
});

const TRAIL = [{ name: "Home", path: "/" }, { name: "Insights", path: "/insights/" }, { name: "Guides" }];

export default async function GuidesPage() {
  const [categories, content] = await Promise.all([getGuideCategories(), getGuides()]);
  const guides = content.map(toCard);
  const featured = guides.find((guide) => guide.featured && guide.available);
  return (
    <GuidePageFrame trail={TRAIL}>
      <GuideBrowser
        guides={guides}
        categories={categories}
        intro={
          <>
            <Breadcrumbs trail={TRAIL} />
            <h1>
              Guides for hiring and building <br className="gh-br" />
              global teams.
            </h1>
            <p className="gh-lede">
              In-depth, practical guides on hiring tech talent, choosing a hiring model, employing people abroad and
              running remote engineering teams.
            </p>
          </>
        }
      >
        {featured && <FeaturedGuide guide={featured} />}
      </GuideBrowser>
    </GuidePageFrame>
  );
}
