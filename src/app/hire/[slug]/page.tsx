import "@/styles/site/shared-f076ce76.css";
import "@/styles/site/shared-6059be41.css";
import "@/styles/site/shared-b479e646.css";
import "@/styles/site/hire-react-developers-0f8b7379.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/shared-5164630d.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/shared-d3b962fe.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-1c87a20c.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/hire-react-developers-363f7f17.css";
import "@/styles/site/global-c595f5c0.css";
import "@/styles/site/testimonials-more.css";
import "@/styles/site/hire-react-rates.css";
import "@/styles/hire-guide.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import HireHeroSection from "@/components/sections/hire-page/hire-hero";
import ClientLogosSection from "@/components/common/client-logos";
import OnThisPageSection from "@/components/sections/hire-page/on-this-page";
import WhyRapidbrainsSection from "@/components/sections/hire-page/why-rapidbrains";
import ProfilesSection from "@/components/sections/hire-page/profiles";
import HowSection from "@/components/sections/hire-page/how";
import VettingSection from "@/components/sections/hire-page/vetting";
import RatesSection from "@/components/sections/hire-page/rates";
import ComparisonSection from "@/components/sections/hire-page/comparison";
import ModelsSection from "@/components/sections/hire-page/models";
import TimeZonesSection from "@/components/sections/hire-page/time-zones";
import GermanySection from "@/components/sections/hire-page/germany";
import SkillsSection from "@/components/sections/hire-page/skills";
import ClientStoriesSection from "@/components/common/client-stories";
import GuideSection from "@/components/sections/hire-page/guide";
import FaqSection from "@/components/sections/hire-page/faq";
import RelatedHiringPagesSection from "@/components/sections/hire-page/related-hiring-pages";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";
import ContactmodalSection from "@/components/common/contactmodal";
import { plainText } from "@/lib/blog/inline";
import { getHirePage, getHirePages } from "@/lib/hire/api";
import { shownSections } from "@/lib/hire/sections";
import { tierMidpoints } from "@/lib/hire/calc";
import { inlineHtml, rateRange } from "@/lib/hire/links";
import type { HirePage } from "@/lib/hire/types";
import { absoluteUrl } from "@/lib/paths";

/**
 * Hire pages written in Grow (/hire/<slug>/). Same sections, order and markup as the hand-built
 * /hire/react-developers/ page; only the content comes from Grow. Every published page is rendered
 * to static HTML at build time; any other slug is a 404 (a static export has no server).
 * A slug with its own folder under src/app/hire/ is never taken over (see isHandBuilt).
 */
export const dynamicParams = false;

// A static export needs at least one path; with no pages yet this one renders as a 404 page.
const NO_PAGES_PLACEHOLDER = "_no-pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const pages = await getHirePages();
  return pages.length ? pages.map((p) => ({ slug: p.slug })) : [{ slug: NO_PAGES_PLACEHOLDER }];
}

const pagePath = (slug: string) => `/hire/${slug}/`;

function seoTitle(page: HirePage) {
  return page.seo_title || `${page.content.hero.title} ${page.content.hero.title_highlight}`.trim() + ` | ${siteConfig.name}`;
}

function seoDescription(page: HirePage) {
  return page.meta_description || plainText(page.content.hero.intro).slice(0, 300) || undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getHirePage((await params).slug);
  if (!page) return { title: "Not found", robots: { index: false, follow: false } };

  const title = seoTitle(page);
  const description = seoDescription(page);
  const canonical = page.canonical_url || pagePath(page.slug);
  const imageUrl = page.og_image_url || page.content.hero.image.url;
  const images = imageUrl ? [{ url: absoluteUrl(imageUrl), alt: page.content.hero.image.alt || title }] : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: page.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      url: pagePath(page.slug),
      siteName: siteConfig.name,
      locale: "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images?.map((i) => i.url),
    },
  };
}

/** BreadcrumbList, Service (with the rate range) and FAQPage, as on the hand-built page. */
function structuredData(page: HirePage) {
  const c = page.content;
  const url = absoluteUrl(page.canonical_url || pagePath(page.slug));
  const crumbs = [
    { name: "Home", item: absoluteUrl("/") },
    ...(c.hero.breadcrumb_parent_label
      ? [{ name: c.hero.breadcrumb_parent_label, item: absoluteUrl(c.hero.breadcrumb_parent_url || "/hire/") }]
      : []),
    { name: c.hero.breadcrumb_label || page.name, item: url },
  ];
  const prices = c.rates.tiers.flatMap((t) => rateRange(t.rate) ?? []);
  const area = (name: string) => ({
    "@type": /worldwide|union|europe|asia|america|middle east|latam|apac/i.test(name) ? "Place" : "Country",
    name,
  });
  const faqs = c.faq.items.filter((f) => f.question && f.answer);

  const items: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((cr, i) => ({ "@type": "ListItem", position: i + 1, name: cr.name, item: cr.item })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.service.name || page.name,
      ...(c.service.service_type ? { serviceType: c.service.service_type } : {}),
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      ...(c.service.area_served.length ? { areaServed: c.service.area_served.map(area) } : {}),
      url,
      ...(prices.length
        ? {
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: String(Math.min(...prices)),
              highPrice: String(Math.max(...prices)),
            },
          }
        : {}),
    },
  ];
  if (faqs.length) {
    items.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: plainText(f.question),
        acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) },
      })),
    });
  }
  return JSON.stringify(items);
}

/** What public/js/hire-page.js needs from the page: type notes, estimator rates and markets. */
function scriptData(page: HirePage) {
  const c = page.content;
  return JSON.stringify({
    tech: page.tech_name,
    typeNotes: Object.fromEntries(c.profiles.types.filter((t) => t.key).map((t) => [t.key, inlineHtml(t.note)])),
    mids: tierMidpoints(c.rates),
    markets: c.rates.markets.map((m) => ({ name: m.name, note: m.note, costs: m.costs })),
  }).replace(/</g, "\\u003c");
}

export default async function HirePageRoute({ params }: Props) {
  const page = await getHirePage((await params).slug);
  if (!page) notFound();
  const c = page.content;
  // Anything the editor left blank is left off the page.
  const shown = shownSections(c);

  return (
    <>
      <SiteFonts faces={[{"family":"Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={structuredData(page)} />
      <script type="application/json" id="rbHireData" dangerouslySetInnerHTML={{ __html: scriptData(page) }} />
      <SiteHeader />
      <main id="top" className="rbh">
        <HireHeroSection hero={c.hero} />
        <ClientLogosSection />
        <OnThisPageSection subnav={c.subnav} shown={shown} />
        {shown.why ? <WhyRapidbrainsSection why={c.why} /> : null}
        {shown.profiles ? <ProfilesSection profiles={c.profiles} /> : null}
        {shown.how ? <HowSection how={c.how} /> : null}
        {shown.vetting ? <VettingSection vetting={c.vetting} /> : null}
        {shown.rates ? <RatesSection rates={c.rates} tech={page.tech_name} /> : null}
        {shown.comparison ? <ComparisonSection comparison={c.comparison} /> : null}
        {shown.models ? <ModelsSection models={c.models} /> : null}
        {shown.time_zones ? <TimeZonesSection timeZones={c.time_zones} /> : null}
        {shown.germany ? <GermanySection germany={c.germany} /> : null}
        {shown.skills ? <SkillsSection skills={c.skills} /> : null}
        <template />
        <ClientStoriesSection variant="hire" />
        <GuideSection guide={c.guide} />
        {shown.faq ? <FaqSection faq={c.faq} /> : null}
        <RelatedHiringPagesSection related={c.related} />
      </main>
      <CallbackSection />
      <SiteFooter />
      <ContactmodalSection />
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/109bcd0f.js", "/js/9ae0504a.js", "/js/0f0050b4.js", "/js/hire-page.js", "/js/hire-react-rates.js", "/js/f2edea09.js", "/js/c9271cb2.js"]} />
    </>
  );
}
