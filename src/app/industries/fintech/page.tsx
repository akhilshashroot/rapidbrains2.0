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
import FintechEngineersAndProductTeamsOnboardedSection from "@/components/sections/industries-fintech/fintech-engineers-and-product-teams-onboarded";
import ClientTrustSection from "@/components/common/client-trust";
import PlannerSection from "@/components/sections/industries-fintech/planner";
import BudgetSection from "@/components/common/budget";
import LensSection from "@/components/sections/industries-fintech/lens";
import VettedForHowFinanceIsBuiltSection from "@/components/sections/industries-fintech/vetted-for-how-finance-is-built";
import ReadyForYourAuditorsAndYourSection from "@/components/sections/industries-fintech/ready-for-your-auditors-and-your";
import FourWaysToaddCapacitySection from "@/components/sections/industries-fintech/four-ways-toadd-capacity";
import YourOptionsForFintechCapacityComparedSection from "@/components/sections/industries-fintech/your-options-for-fintech-capacity-compared";
import FintechTeamsThatShippedFasterSection from "@/components/sections/industries-fintech/fintech-teams-that-shipped-faster";
import FintechHiringResourcesSection from "@/components/sections/industries-fintech/fintech-hiring-resources";
import FaqSection from "@/components/sections/industries-fintech/faq";
import SfbarSection from "@/components/common/sfbar";
import SfmodalSection from "@/components/sections/industries-fintech/sfmodal";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire Fintech Developers & Engineering Teams, Onboarded in 24 Hours | RapidBrains"
  },
  "description": "Plan your fintech engineering team for payments, digital banking, lending or compliance. Engineers vetted on PCI DSS, PSD2, ISO 20022 and DORA-ready delivery, onboarded in 24 hours.",
  "alternates": {
    "canonical": "/industries/fintech/"
  },
  "openGraph": {
    "title": "Hire Fintech Developers & Engineering Teams, Onboarded in 24 Hours | RapidBrains",
    "description": "Plan your fintech engineering team for payments, digital banking, lending or compliance. Engineers vetted on PCI DSS, PSD2, ISO 20022 and DORA-ready delivery, onboarded in 24 hours.",
    "type": "website",
    "url": "/industries/fintech/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire Fintech Developers & Engineering Teams, Onboarded in 24 Hours | RapidBrains",
    "description": "Plan your fintech engineering team for payments, digital banking, lending or compliance. Engineers vetted on PCI DSS, PSD2, ISO 20022 and DORA-ready delivery, onboarded in 24 hours."
  }
};

export default function FintechAndFinancialServicesPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Businesses\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Fintech & Financial Services\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How much does a fintech engineering team cost with RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A typical team of 7 for \\u201cbuild payment flows\\u201d (a Solutions Architect, 2 Payments Engineers, 2 Backend Engineers, a Security Engineer and a QA Automation Engineer) costs about $36,300 a month with RapidBrains, compared with roughly $120,800 a month to hire the same team locally in the US. Use the planner above for your own mix.\"}}, {\"@type\": \"Question\", \"name\": \"Do your engineers understand PCI DSS, PSD2 and DORA?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Engineers are vetted on payments, open banking and security work in regulated environments. Certification itself applies to your company and systems; our engineers work inside your controls.\"}}, {\"@type\": \"Question\", \"name\": \"Can they work under our audit and access controls?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. They follow your access, change-management and device policies, and we provide the documentation your auditors ask for. [confirm]\"}}, {\"@type\": \"Question\", \"name\": \"Do you have engineers for fraud and risk?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Data scientists and data engineers with fraud scoring, credit risk and transaction monitoring experience.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the code and IP?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do. Every engineer signs an NDA and IP assignment to your company from day one.\"}}, {\"@type\": \"Question\", \"name\": \"Should we use Hire on Demand or a Dedicated Team?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Use Hire on Demand to add one or two specialists to an existing team. Use a Dedicated Team when you need a full squad with its own lead to own a product or workstream.\"}}, {\"@type\": \"Question\", \"name\": \"Can we hire engineers permanently later?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Convert them to your own payroll, or employ them in their country through Employ Globally without setting up an entity.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[21]} />
        <main id="top">
          <FintechEngineersAndProductTeamsOnboardedSection />
          <ClientTrustSection />
          <PlannerSection />
          <BudgetSection />
          <LensSection />
          <VettedForHowFinanceIsBuiltSection />
          <ReadyForYourAuditorsAndYourSection />
          <FourWaysToaddCapacitySection />
          <YourOptionsForFintechCapacityComparedSection />
          <FintechTeamsThatShippedFasterSection />
          <FintechHiringResourcesSection />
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
      <PageScripts scripts={["/js/0f0050b4.js", "/js/3d0cb101.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
