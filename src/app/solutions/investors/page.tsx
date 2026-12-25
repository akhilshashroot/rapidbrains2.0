import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-5da030f2.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/shared-c8f97db3.css";
import "@/styles/site/shared-04377d95.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-1c87a20c.css";
import "@/styles/site/shared-39d6111e.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import EngineeringTalentForYourPortfolioOnboardedSection from "@/components/sections/solutions-investors/engineering-talent-for-your-portfolio-onboarded";
import ClientTrustSection from "@/components/common/client-trust";
import PlannerSection from "@/components/sections/solutions-investors/planner";
import BudgetSection from "@/components/common/budget";
import LensSection from "@/components/sections/solutions-investors/lens";
import BuiltForPortfolioValueCreationSection from "@/components/sections/solutions-investors/built-for-portfolio-value-creation";
import ClearReportingForBoardsAndOperatingSection from "@/components/sections/solutions-investors/clear-reporting-for-boards-and-operating";
import FourWaysToaddCapacitySection from "@/components/sections/solutions-investors/four-ways-toadd-capacity";
import YourOptionsForPortfolioTalentComparedSection from "@/components/sections/solutions-investors/your-options-for-portfolio-talent-compared";
import PortfoliosThatMovedFasterSection from "@/components/sections/solutions-investors/portfolios-that-moved-faster";
import InvestorResourcesSection from "@/components/sections/solutions-investors/investor-resources";
import FaqSection from "@/components/sections/solutions-investors/faq";
import SfbarSection from "@/components/common/sfbar";
import SfmodalSection from "@/components/sections/solutions-investors/sfmodal";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Technical Talent & Due Diligence for VC and PE Portfolios | RapidBrains"
  },
  "description": "One talent partner for your portfolio: technical due diligence, interim CTOs and vetted engineering teams for portfolio companies, onboarded in 24 hours with portfolio-wide terms.",
  "alternates": {
    "canonical": "/solutions/investors/"
  },
  "openGraph": {
    "title": "Technical Talent & Due Diligence for VC and PE Portfolios | RapidBrains",
    "description": "One talent partner for your portfolio: technical due diligence, interim CTOs and vetted engineering teams for portfolio companies, onboarded in 24 hours with portfolio-wide terms.",
    "type": "website",
    "url": "/solutions/investors/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Technical Talent & Due Diligence for VC and PE Portfolios | RapidBrains",
    "description": "One talent partner for your portfolio: technical due diligence, interim CTOs and vetted engineering teams for portfolio companies, onboarded in 24 hours with portfolio-wide terms."
  }
};

export default function InvestorsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Businesses\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Investors\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How much does a post-deal engineering team cost with RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A typical team of 5 for \\u201cfirst 100 days\\u201d (a Fractional CTO, a Engineering Manager, 2 Backend Engineers and a DevOps / SRE) costs about $31,500 a month with RapidBrains, compared with roughly $96,900 a month to hire the same team locally in the US. Use the planner above for your own mix.\"}}, {\"@type\": \"Question\", \"name\": \"Do you run technical due diligence?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Diligence leads and security engineers assess code, architecture, security and team before or after a deal, under NDA.\"}}, {\"@type\": \"Question\", \"name\": \"Can you provide interim CTOs?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Fractional CTOs and engineering managers can start within days to lead the first 100 days.\"}}, {\"@type\": \"Question\", \"name\": \"Can we have one agreement for the whole portfolio?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Portfolio-wide terms, one rate card and consolidated reporting. [confirm]\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the work and IP?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The portfolio company does. Every engineer signs an NDA and IP assignment from day one.\"}}, {\"@type\": \"Question\", \"name\": \"Can portfolio companies hire permanently?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. We recruit permanent leaders and engineers for a one-time 9% fee, or employ them through our EOR.\"}}, {\"@type\": \"Question\", \"name\": \"Which portfolio companies is this for?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Venture-backed and PE-owned software and tech-enabled businesses, from Series A to buyout.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[16]} />
        <main id="top">
          <EngineeringTalentForYourPortfolioOnboardedSection />
          <ClientTrustSection />
          <PlannerSection />
          <BudgetSection />
          <LensSection />
          <BuiltForPortfolioValueCreationSection />
          <ClearReportingForBoardsAndOperatingSection />
          <FourWaysToaddCapacitySection />
          <YourOptionsForPortfolioTalentComparedSection />
          <PortfoliosThatMovedFasterSection />
          <InvestorResourcesSection />
          <FaqSection />
        </main>
        <SfbarSection />
        <div className="sf-scrim" id="sfScrim" />
        <aside className="sf-drawer" id="sfDrawer" role="dialog" aria-modal="true" aria-label="Role details">
          <button className="sf-x" type="button" id="sfDrawerClose" aria-label="Close">
            ×
          </button>
          <div id="sfDrawerBody" />
        </aside>
        <SfmodalSection />
        <div className="sf-toast" id="sfToast" role="status" aria-live="polite" />
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/7830af35.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
