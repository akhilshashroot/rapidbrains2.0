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
import SaasEngineersAndProductTeamsOnboardedSection from "@/components/sections/industries-technology-and-saas/saas-engineers-and-product-teams-onboarded";
import ClientTrustSection from "@/components/common/client-trust";
import PlannerSection from "@/components/sections/industries-technology-and-saas/planner";
import BudgetSection from "@/components/common/budget";
import LensSection from "@/components/sections/industries-technology-and-saas/lens";
import VettedForHowSaasIsBuiltSection from "@/components/sections/industries-technology-and-saas/vetted-for-how-saas-is-built";
import ReadyForYourEnterpriseCustomersSecuritySection from "@/components/sections/industries-technology-and-saas/ready-for-your-enterprise-customers-security";
import FourWaysToaddCapacitySection from "@/components/sections/industries-technology-and-saas/four-ways-toadd-capacity";
import YourOptionsForSaasCapacityComparedSection from "@/components/sections/industries-technology-and-saas/your-options-for-saas-capacity-compared";
import SaasTeamsThatShippedFasterSection from "@/components/sections/industries-technology-and-saas/saas-teams-that-shipped-faster";
import SaasHiringResourcesSection from "@/components/sections/industries-technology-and-saas/saas-hiring-resources";
import FaqSection from "@/components/sections/industries-technology-and-saas/faq";
import SfbarSection from "@/components/common/sfbar";
import SfmodalSection from "@/components/sections/industries-technology-and-saas/sfmodal";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire SaaS Developers & Engineering Teams, Onboarded in 24 Hours | RapidBrains"
  },
  "description": "Plan your SaaS engineering team by initiative: new product, platform scale, AI features or cloud migration. See the cost and how far your budget goes. Vetted engineers onboarded in 24 hours.",
  "alternates": {
    "canonical": "/industries/technology-and-saas/"
  },
  "openGraph": {
    "title": "Hire SaaS Developers & Engineering Teams, Onboarded in 24 Hours | RapidBrains",
    "description": "Plan your SaaS engineering team by initiative: new product, platform scale, AI features or cloud migration. See the cost and how far your budget goes. Vetted engineers onboarded in 24 hours.",
    "type": "website",
    "url": "/industries/technology-and-saas/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire SaaS Developers & Engineering Teams, Onboarded in 24 Hours | RapidBrains",
    "description": "Plan your SaaS engineering team by initiative: new product, platform scale, AI features or cloud migration. See the cost and how far your budget goes. Vetted engineers onboarded in 24 hours."
  }
};

export default function TechnologyAndSaaSPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Businesses\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Technology & SaaS\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How much does a SaaS engineering team cost with RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A platform team of nine (a solutions architect, three backend engineers, two frontend engineers, a DevOps engineer, a data engineer and a QA engineer) costs about $42,100 a month with RapidBrains, compared with roughly $146,900 a month to hire the same team locally in the US. Use the planner above for your own mix.\"}}, {\"@type\": \"Question\", \"name\": \"Will engineers work in our time zone and tools?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Engineers join your Slack, Jira and GitHub, work in your sprints and keep at least four hours of overlap with your core team. [confirm]\"}}, {\"@type\": \"Question\", \"name\": \"Can they work under our SOC 2 or ISO 27001 controls?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. They follow your access, change-management and device policies, and we provide the documentation your auditors ask for. [confirm]\"}}, {\"@type\": \"Question\", \"name\": \"Do you have engineers for AI and LLM features?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. AI, LLM and MLOps engineers are vetted on retrieval, evaluation and production cost control, not just prototypes.\"}}, {\"@type\": \"Question\", \"name\": \"Should we use Hire on Demand or a Dedicated Team?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Use Hire on Demand to add one or two specialists to an existing squad. Use a Dedicated Team when you need a full squad with its own lead to own a product area.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the code and IP?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do. Every engineer signs an NDA and IP assignment to your company from day one.\"}}, {\"@type\": \"Question\", \"name\": \"Can we hire engineers permanently later?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Convert them to your own payroll, or employ them in their country through Employ Globally without setting up an entity.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[20]} />
        <main id="top">
          <SaasEngineersAndProductTeamsOnboardedSection />
          <ClientTrustSection />
          <PlannerSection />
          <BudgetSection />
          <LensSection />
          <VettedForHowSaasIsBuiltSection />
          <ReadyForYourEnterpriseCustomersSecuritySection />
          <FourWaysToaddCapacitySection />
          <YourOptionsForSaasCapacityComparedSection />
          <SaasTeamsThatShippedFasterSection />
          <SaasHiringResourcesSection />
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
      <PageScripts scripts={["/js/0f0050b4.js", "/js/21fd9f86.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
