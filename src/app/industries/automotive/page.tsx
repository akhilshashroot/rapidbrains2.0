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
import AutomotiveSoftwareEngineersOnboardedIn24Section from "@/components/sections/industries-automotive/automotive-software-engineers-onboarded-in-24";
import ClientTrustSection from "@/components/common/client-trust";
import PlannerSection from "@/components/sections/industries-automotive/planner";
import BudgetSection from "@/components/common/budget";
import LensSection from "@/components/sections/industries-automotive/lens";
import VettedForHowVehiclesAreBuiltSection from "@/components/sections/industries-automotive/vetted-for-how-vehicles-are-built";
import ReadyForAspiceAssessmentsAndOemSection from "@/components/sections/industries-automotive/ready-for-aspice-assessments-and-oem";
import FourWaysToaddCapacitySection from "@/components/sections/industries-automotive/four-ways-toadd-capacity";
import YourOptionsForAutomotiveCapacityComparedSection from "@/components/sections/industries-automotive/your-options-for-automotive-capacity-compared";
import AutomotiveTeamsThatDeliveredFasterSection from "@/components/sections/industries-automotive/automotive-teams-that-delivered-faster";
import AutomotiveHiringResourcesSection from "@/components/sections/industries-automotive/automotive-hiring-resources";
import FaqSection from "@/components/sections/industries-automotive/faq";
import SfbarSection from "@/components/common/sfbar";
import SfmodalSection from "@/components/sections/industries-automotive/sfmodal";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire Automotive Software Engineers (AUTOSAR, ISO 26262) | RapidBrains"
  },
  "description": "Plan your automotive and mobility engineering team for embedded ECUs, ADAS, infotainment or connected vehicles. Engineers vetted on AUTOSAR, ISO 26262 and ASPICE, onboarded in 24 hours.",
  "alternates": {
    "canonical": "/industries/automotive/"
  },
  "openGraph": {
    "title": "Hire Automotive Software Engineers (AUTOSAR, ISO 26262) | RapidBrains",
    "description": "Plan your automotive and mobility engineering team for embedded ECUs, ADAS, infotainment or connected vehicles. Engineers vetted on AUTOSAR, ISO 26262 and ASPICE, onboarded in 24 hours.",
    "type": "website",
    "url": "/industries/automotive/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire Automotive Software Engineers (AUTOSAR, ISO 26262) | RapidBrains",
    "description": "Plan your automotive and mobility engineering team for embedded ECUs, ADAS, infotainment or connected vehicles. Engineers vetted on AUTOSAR, ISO 26262 and ASPICE, onboarded in 24 hours."
  }
};

export default function AutomotiveAndMobilityPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Businesses\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Automotive & Mobility\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How much does an automotive software team cost with RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A typical team of 6 for \\u201cembedded ecu software\\u201d (a Vehicle Software Architect, 3 Embedded Software Engineers, a Functional Safety Engineer and a HIL / SIL Test Engineer) costs about $31,100 a month with RapidBrains, compared with roughly $99,000 a month to hire the same team locally in the US. Use the planner above for your own mix.\"}}, {\"@type\": \"Question\", \"name\": \"Do your engineers know AUTOSAR and ISO 26262?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Embedded engineers are vetted on AUTOSAR Classic and Adaptive, and safety engineers on ISO 26262 analyses and evidence.\"}}, {\"@type\": \"Question\", \"name\": \"Can they work in our ASPICE process and toolchain?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. They follow your process, reviews and traceability, using your licences and labs. [confirm]\"}}, {\"@type\": \"Question\", \"name\": \"Do you cover ADAS, infotainment and connected vehicles?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Perception, HMI and connected-vehicle engineers are available alongside embedded and safety specialists.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the code and IP?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do. Every engineer signs an NDA and IP assignment to your company from day one.\"}}, {\"@type\": \"Question\", \"name\": \"Should we use Hire on Demand or a Dedicated Team?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Use Hire on Demand to add one or two specialists to an existing team. Use a Dedicated Team when you need a full squad with its own lead to own a product or workstream.\"}}, {\"@type\": \"Question\", \"name\": \"Can we hire engineers permanently later?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Convert them to your own payroll, or employ them in their country through Employ Globally without setting up an entity.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[23]} />
        <main id="top">
          <AutomotiveSoftwareEngineersOnboardedIn24Section />
          <ClientTrustSection />
          <PlannerSection />
          <BudgetSection />
          <LensSection />
          <VettedForHowVehiclesAreBuiltSection />
          <ReadyForAspiceAssessmentsAndOemSection />
          <FourWaysToaddCapacitySection />
          <YourOptionsForAutomotiveCapacityComparedSection />
          <AutomotiveTeamsThatDeliveredFasterSection />
          <AutomotiveHiringResourcesSection />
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
      <PageScripts scripts={["/js/0f0050b4.js", "/js/88ff9bae.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
