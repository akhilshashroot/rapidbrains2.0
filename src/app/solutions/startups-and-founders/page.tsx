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
import BuildYourStartupsEngineeringTeamOnboardedSection from "@/components/sections/solutions-startups-and-founders/build-your-startups-engineering-team-onboarded";
import ClientTrustSection from "@/components/common/client-trust";
import PlannerSection from "@/components/sections/solutions-startups-and-founders/planner";
import RunwaySection from "@/components/sections/solutions-startups-and-founders/runway";
import NoCtoSection from "@/components/sections/solutions-startups-and-founders/no-cto";
import TermsBuiltForFoundersSection from "@/components/sections/solutions-startups-and-founders/terms-built-for-founders";
import GrowWithonePartnerSection from "@/components/sections/solutions-startups-and-founders/grow-withone-partner";
import TheStartupOptionsComparedSection from "@/components/sections/solutions-startups-and-founders/the-startup-options-compared";
import FoundersWhoMovedFasterSection from "@/components/sections/solutions-startups-and-founders/founders-who-moved-faster";
import BackedByAnAcceleratorOrVcSection from "@/components/sections/solutions-startups-and-founders/backed-by-an-accelerator-or-vc";
import StartupHiringResourcesSection from "@/components/sections/solutions-startups-and-founders/startup-hiring-resources";
import FaqSection from "@/components/sections/solutions-startups-and-founders/faq";
import SfbarSection from "@/components/common/sfbar";
import SfmodalSection from "@/components/sections/solutions-startups-and-founders/sfmodal";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire Developers for Startups: Engineering Team Onboarded in 24 Hours | RapidBrains"
  },
  "description": "Plan your startup engineering team by stage, see what it costs and how much runway it saves. Vetted developers onboarded in 24 hours, from 20 hours a week, zero hiring fee.",
  "alternates": {
    "canonical": "/solutions/startups-and-founders/"
  },
  "openGraph": {
    "title": "Hire Developers for Startups: Engineering Team Onboarded in 24 Hours | RapidBrains",
    "description": "Plan your startup engineering team by stage, see what it costs and how much runway it saves. Vetted developers onboarded in 24 hours, from 20 hours a week, zero hiring fee.",
    "type": "website",
    "url": "/solutions/startups-and-founders/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire Developers for Startups: Engineering Team Onboarded in 24 Hours | RapidBrains",
    "description": "Plan your startup engineering team by stage, see what it costs and how much runway it saves. Vetted developers onboarded in 24 hours, from 20 hours a week, zero hiring fee."
  }
};

export default function StartupsAndFoundersPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Businesses\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Startups & Founders\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How much does a startup engineering team cost?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A seed-stage team of a tech lead, two full-stack engineers, a QA engineer and a designer costs about $20,900 a month with RapidBrains, compared with roughly $76,000 a month to hire the same team locally in the US. Use the planner above for your own mix.\"}}, {\"@type\": \"Question\", \"name\": \"Can I start part-time?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Start from 20 hours a week and move to full-time as your product and funding grow. [confirm minimum]\"}}, {\"@type\": \"Question\", \"name\": \"I\\u2019m a non-technical founder. Where do I start?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Start with a fractional CTO and one full-stack engineer. The CTO sets the architecture and hiring bar, and our team handles vetting, contracts and payroll.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the code?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do. Every engineer signs an NDA and IP assignment to your company from day one.\"}}, {\"@type\": \"Question\", \"name\": \"Can engineers get equity or join us full-time later?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. You can convert contractors to full-time employees, either on your payroll or employed by RapidBrains in their country through Employ Globally.\"}}, {\"@type\": \"Question\", \"name\": \"How fast can we scale after a funding round?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Individual hires are onboarded in 24 hours, and a dedicated team kicks off in 24 hours with the full team in place in 1\\u20132 weeks.\"}}, {\"@type\": \"Question\", \"name\": \"What if an engineer isn\\u2019t the right fit?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We replace them quickly at no extra cost and handle the handover, so your roadmap keeps moving.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[15]} />
        <main id="top">
          <BuildYourStartupsEngineeringTeamOnboardedSection />
          <ClientTrustSection />
          <PlannerSection />
          <RunwaySection />
          <NoCtoSection />
          <TermsBuiltForFoundersSection />
          <GrowWithonePartnerSection />
          <TheStartupOptionsComparedSection />
          <FoundersWhoMovedFasterSection />
          <BackedByAnAcceleratorOrVcSection />
          <StartupHiringResourcesSection />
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
      <PageScripts scripts={["/js/0f0050b4.js", "/js/f5afb8d2.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
