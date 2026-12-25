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
import "@/styles/site/pricing-ae812943.css";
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

export const metadata: Metadata = {
  "title": {
    "absolute": "Pricing: Contract Developers, Dedicated Teams, Permanent Hiring & EOR | RapidBrains"
  },
  "description": "Transparent pricing for every way you hire: contract developers with location-based hourly rates, dedicated teams, permanent hiring and Employer of Record. No upfront fees, no hidden costs.",
  "alternates": {
    "canonical": "/pricing/"
  },
  "openGraph": {
    "title": "Pricing: Contract Developers, Dedicated Teams, Permanent Hiring & EOR | RapidBrains",
    "description": "Transparent pricing for every way you hire: contract developers with location-based hourly rates, dedicated teams, permanent hiring and Employer of Record. No upfront fees, no hidden costs.",
    "type": "website",
    "url": "/pricing/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Pricing: Contract Developers, Dedicated Teams, Permanent Hiring & EOR | RapidBrains",
    "description": "Transparent pricing for every way you hire: contract developers with location-based hourly rates, dedicated teams, permanent hiring and Employer of Record. No upfront fees, no hidden costs."
  }
};

export default function PricingPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"[{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Pricing\", \"item\": \"https://www.rapidbrains.com/pricing\"}]}, {\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Are there any upfront or hidden fees?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. There are no setup fees or charges for profiles and interviews. You pay only once someone starts working for you.\"}}, {\"@type\": \"Question\", \"name\": \"What does the hourly rate include?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The professional's pay, vetting, contracts, payroll, taxes, compliance, account management and free replacement. One all-inclusive rate.\"}}, {\"@type\": \"Question\", \"name\": \"How does billing work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You receive one invoice per month, in EUR, USD or GBP, covering everyone working with you. Payment terms are 15 days.\"}}, {\"@type\": \"Question\", \"name\": \"What if the hire doesn't work out?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"For contract talent and dedicated teams, we replace them free of charge. Permanent hires carry a 90-day replacement guarantee.\"}}, {\"@type\": \"Question\", \"name\": \"Can I move a contractor to full-time?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. After 3 months you can employ them directly or keep them employed through our EOR.\"}}, {\"@type\": \"Question\", \"name\": \"Do you offer discounts for larger teams?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Teams of 5 or more get volume pricing. Ask for a quote.\"}}, {\"@type\": \"Question\", \"name\": \"How much notice do I need to give?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Two weeks for contract talent and 30 days for dedicated teams. EOR employment ends according to local law.\"}}]}]"} />
      <SiteHeader />
      <main id="top" className="rbh">
        <PricingHeroSection />
        <OnThisPageSection />
        <PlansSection />
        <ComparisonSection />
        <EstimateSection />
        <IncludedSection />
        <MarketSection />
        <FaqSection />
      </main>
      <CallbackSection />
      <SiteFooter />
      <ContactmodalSection />
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/109bcd0f.js", "/js/9ae0504a.js", "/js/0f0050b4.js", "/js/8e31f04b.js", "/js/a47dc9c3.js", "/js/5986c786.js", "/js/e5295bbb.js", "/js/c9271cb2.js"]} />
    </>
  );
}
