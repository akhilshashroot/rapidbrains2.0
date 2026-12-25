import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-5da030f2.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/shared-510ac7d3.css";
import "@/styles/site/shared-c8f97db3.css";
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
import SpecialistEngineersForTechCompaniesOnboardedSection from "@/components/sections/solutions-technology-companies/specialist-engineers-for-tech-companies-onboarded";
import ClientTrustSection from "@/components/common/client-trust";
import PlannerSection from "@/components/sections/solutions-technology-companies/planner";
import BudgetSection from "@/components/common/budget";
import LensSection from "@/components/sections/solutions-technology-companies/lens";
import VettedForSpecialistWorkSection from "@/components/sections/solutions-technology-companies/vetted-for-specialist-work";
import FitsYourSecurityProgrammeSection from "@/components/sections/solutions-technology-companies/fits-your-security-programme";
import FourWaysToaddCapacitySection from "@/components/sections/solutions-technology-companies/four-ways-toadd-capacity";
import YourOptionsForSpecialistCapacityComparedSection from "@/components/sections/solutions-technology-companies/your-options-for-specialist-capacity-compared";
import TechnologyTeamsThatShippedFasterSection from "@/components/sections/solutions-technology-companies/technology-teams-that-shipped-faster";
import TechnologyHiringResourcesSection from "@/components/sections/solutions-technology-companies/technology-hiring-resources";
import FaqSection from "@/components/sections/solutions-technology-companies/faq";
import SfbarSection from "@/components/common/sfbar";
import SfmodalSection from "@/components/sections/solutions-technology-companies/sfmodal";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Specialist Engineering Capacity for Technology Companies | RapidBrains"
  },
  "description": "Add specialist engineers to your technology company without slowing delivery: AI, platform, security and product engineers vetted on your stack and onboarded in 24 hours.",
  "alternates": {
    "canonical": "/solutions/technology-companies/"
  },
  "openGraph": {
    "title": "Specialist Engineering Capacity for Technology Companies | RapidBrains",
    "description": "Add specialist engineers to your technology company without slowing delivery: AI, platform, security and product engineers vetted on your stack and onboarded in 24 hours.",
    "type": "website",
    "url": "/solutions/technology-companies/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Specialist Engineering Capacity for Technology Companies | RapidBrains",
    "description": "Add specialist engineers to your technology company without slowing delivery: AI, platform, security and product engineers vetted on your stack and onboarded in 24 hours."
  }
};

export default function TechnologyCompaniesPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Businesses\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Technology Companies\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How much does a specialist team cost with RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A typical team of 5 for \\u201cadd ai capability\\u201d (a Staff Engineer, 2 AI / LLM Engineers, a MLOps Engineer and a Data Engineer) costs about $30,000 a month with RapidBrains, compared with roughly $100,000 a month to hire the same team locally in the US. Use the planner above for your own mix.\"}}, {\"@type\": \"Question\", \"name\": \"Which specialists do you provide?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"AI and ML, platform, DevOps and SRE, security, data, performance and senior product engineers.\"}}, {\"@type\": \"Question\", \"name\": \"Can specialists join part-time?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Hire on Demand starts from 20 hours a week. [confirm]\"}}, {\"@type\": \"Question\", \"name\": \"How do you vet specialists?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Hands-on tasks scored by senior practitioners in each discipline, plus communication and remote-readiness checks.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the code and IP?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do. Every engineer signs an NDA and IP assignment to your company from day one.\"}}, {\"@type\": \"Question\", \"name\": \"Should we use Hire on Demand or a Dedicated Team?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Use Hire on Demand to add one or two specialists to an existing team. Use a Dedicated Team when you need a full squad with its own lead to own a product or workstream.\"}}, {\"@type\": \"Question\", \"name\": \"Can we hire engineers permanently later?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Convert them to your own payroll, or employ them in their country through Employ Globally without setting up an entity.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[18]} />
        <main id="top">
          <SpecialistEngineersForTechCompaniesOnboardedSection />
          <ClientTrustSection />
          <PlannerSection />
          <BudgetSection />
          <LensSection />
          <VettedForSpecialistWorkSection />
          <FitsYourSecurityProgrammeSection />
          <FourWaysToaddCapacitySection />
          <YourOptionsForSpecialistCapacityComparedSection />
          <TechnologyTeamsThatShippedFasterSection />
          <TechnologyHiringResourcesSection />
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
      <PageScripts scripts={["/js/0f0050b4.js", "/js/db8c9faf.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
