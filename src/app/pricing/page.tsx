import "@/styles/site/shared-f076ce76.css";
import "@/styles/site/shared-6059be41.css";
import "@/styles/site/shared-b479e646.css";
import "@/styles/site/pricing-6723833d.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/pricing-d4bb643b.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/pricing-a9f8a8bb.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/shared-5164630d.css";
import "@/styles/site/global-58cf8f9b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import PricingHeroSection from "@/components/sections/pricing/pricing-hero";
import OnThisPageSection from "@/components/sections/pricing/on-this-page";
import PlansSection from "@/components/sections/pricing/plans";
import ComparisonSection from "@/components/sections/pricing/comparison";
import EstimateSection from "@/components/sections/pricing/estimate";
import IncludedSection from "@/components/sections/pricing/included";
import MarketSection from "@/components/sections/pricing/market";
import FaqSection from "@/components/sections/pricing/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";
import ContactmodalSection from "@/components/common/contactmodal";
import { getPricingPage, type PricingPage as PricingPageContent } from "@/lib/pricing";

// Rebuilt at once after an edit in the CRM (src/app/api/refresh), and every 5 minutes in case that call is missed.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const { seo_title: title, seo_description: description } = (await getPricingPage()).header;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/pricing/" },
    openGraph: { title, description, type: "website", url: "/pricing/", siteName: "RapidBrains", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}

function structuredData({ faq }: PricingPageContent) {
  const crumb = (position: number, name: string, path: string) => ({
    "@type": "ListItem",
    position,
    name,
    item: `https://www.rapidbrains.com${path}`,
  });
  return JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [crumb(1, "Home", "/"), crumb(2, "Pricing", "/pricing")],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.items.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ]);
}

/** What the page's scripts need: e5295bbb.js (prices by region) and a47dc9c3.js (calculator). */
function scriptData({ prices, plans, estimate }: PricingPageContent) {
  return JSON.stringify({ regions: prices.regions, from: plans.contract.price_before, ...estimate }).replace(/</g, "\\u003c");
}

export default async function PricingPage() {
  const page = await getPricingPage();
  return (
    <>
      <SiteFonts faces={[{"family":"Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={structuredData(page)} />
      <SiteHeader />
      <main id="top" className="rbh">
        <PricingHeroSection page={page} />
        <OnThisPageSection />
        <PlansSection page={page} />
        <ComparisonSection page={page} />
        <EstimateSection page={page} />
        <IncludedSection page={page} />
        <MarketSection page={page} />
        <FaqSection page={page} />
      </main>
      <CallbackSection />
      <SiteFooter />
      <ContactmodalSection />
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <script id="pricingData" type="application/json" dangerouslySetInnerHTML={{ __html: scriptData(page) }} />
      <PageScripts scripts={["/js/109bcd0f.js", "/js/9ae0504a.js", "/js/0f0050b4.js", "/js/8e31f04b.js", "/js/a47dc9c3.js", "/js/5986c786.js", "/js/e5295bbb.js", "/js/c9271cb2.js"]} />
    </>
  );
}
