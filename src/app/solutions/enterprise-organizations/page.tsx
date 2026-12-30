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
import GlobalTechHiringAtEnterpriseScaleSection from "@/components/sections/solutions-enterprise-organizations/global-tech-hiring-at-enterprise-scale";
import ClientTrustSection from "@/components/common/client-trust";
import PlannerSection from "@/components/sections/solutions-enterprise-organizations/planner";
import BudgetSection from "@/components/common/budget";
import LensSection from "@/components/sections/solutions-enterprise-organizations/lens";
import BuiltForEnterpriseProgrammesSection from "@/components/sections/solutions-enterprise-organizations/built-for-enterprise-programmes";
import ReadyForProcurementSecurityAndAuditSection from "@/components/sections/solutions-enterprise-organizations/ready-for-procurement-security-and-audit";
import FourWaysToaddCapacitySection from "@/components/sections/solutions-enterprise-organizations/four-ways-toadd-capacity";
import YourOptionsForEnterpriseTalentComparedSection from "@/components/sections/solutions-enterprise-organizations/your-options-for-enterprise-talent-compared";
import EnterprisesThatMovedFasterSection from "@/components/sections/solutions-enterprise-organizations/enterprises-that-moved-faster";
import EnterpriseResourcesSection from "@/components/sections/solutions-enterprise-organizations/enterprise-resources";
import FaqSection from "@/components/sections/solutions-enterprise-organizations/faq";
import SfbarSection from "@/components/common/sfbar";
import SfmodalSection from "@/components/sections/solutions-enterprise-organizations/sfmodal";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Compliant Global Tech Hiring for Enterprises | RapidBrains"
  },
  "description": "Enterprise talent at scale: vetted engineers, dedicated teams and permanent hires across 85+ countries, with one contract, consolidated reporting and compliant employment.",
  "alternates": {
    "canonical": "/solutions/enterprise-organizations/"
  },
  "openGraph": {
    "title": "Compliant Global Tech Hiring for Enterprises | RapidBrains",
    "description": "Enterprise talent at scale: vetted engineers, dedicated teams and permanent hires across 85+ countries, with one contract, consolidated reporting and compliant employment.",
    "type": "website",
    "url": "/solutions/enterprise-organizations/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Compliant Global Tech Hiring for Enterprises | RapidBrains",
    "description": "Enterprise talent at scale: vetted engineers, dedicated teams and permanent hires across 85+ countries, with one contract, consolidated reporting and compliant employment."
  }
};

export default function EnterpriseOrganizationsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Businesses\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Enterprise Organizations\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How much does an enterprise programme team cost with RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A typical team of 7 for \\u201cmodernise legacy systems\\u201d (a Delivery Lead, a Solutions Architect, 3 Backend Engineers, a DevOps / SRE and a QA Automation Engineer) costs about $35,400 a month with RapidBrains, compared with roughly $118,800 a month to hire the same team locally in the US. Use the planner above for your own mix.\"}}, {\"@type\": \"Question\", \"name\": \"Can you work under our master services agreement?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. We can work under your MSA or ours, with an agreed rate card and SLAs. [confirm]\"}}, {\"@type\": \"Question\", \"name\": \"Can you pass our vendor security review?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. We support security questionnaires, DPAs and audit requests, and engineers follow your controls.\"}}, {\"@type\": \"Question\", \"name\": \"Do you cover contract, team and permanent hiring?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Hire on Demand, Dedicated Teams, Hire Permanently and Employer of Record under one partner.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the code and IP?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do. Every engineer signs an NDA and IP assignment to your company from day one.\"}}, {\"@type\": \"Question\", \"name\": \"Can you consolidate invoicing and reporting?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. One monthly invoice and consolidated reporting on spend, headcount and delivery.\"}}, {\"@type\": \"Question\", \"name\": \"Can we hire in countries where we have no entity?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Our Employer of Record employs talent abroad, starting from $199 a month per employee.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[19]} />
        <main id="top">
          <GlobalTechHiringAtEnterpriseScaleSection />
          <ClientTrustSection />
          <PlannerSection />
          <BudgetSection />
          <LensSection />
          <BuiltForEnterpriseProgrammesSection />
          <ReadyForProcurementSecurityAndAuditSection />
          <FourWaysToaddCapacitySection />
          <YourOptionsForEnterpriseTalentComparedSection />
          <EnterprisesThatMovedFasterSection />
          <EnterpriseResourcesSection />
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
      <PageScripts scripts={["/js/0f0050b4.js", "/js/a4f2d706.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
