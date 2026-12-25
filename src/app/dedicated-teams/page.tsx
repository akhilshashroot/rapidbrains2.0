import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-6e232a6b.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/shared-0c9e2017.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/shared-ae0fa6d3.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/shared-5164630d.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-1c87a20c.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import DedicatedEngineeringTeamsBuiltAroundYourSection from "@/components/sections/dedicated-teams/dedicated-engineering-teams-built-around-your";
import ClientTrustSection from "@/components/common/client-trust";
import RapidbrainsPerformanceMetricsSection from "@/components/sections/dedicated-teams/rapidbrains-performance-metrics";
import OnThisPageSection from "@/components/sections/dedicated-teams/on-this-page";
import YourTeamWithoutTheHiringOverheadSection from "@/components/sections/dedicated-teams/your-team-without-the-hiring-overhead";
import TalentSection from "@/components/sections/dedicated-teams/talent";
import RolesSection from "@/components/sections/dedicated-teams/roles";
import FromBriefToAShippingTeamSection from "@/components/sections/dedicated-teams/from-brief-to-a-shipping-team";
import VettingSection from "@/components/sections/dedicated-teams/vetting";
import FromProductLaunchToLongTermSection from "@/components/sections/dedicated-teams/from-product-launch-to-long-term";
import ResultsSection from "@/components/sections/dedicated-teams/results";
import FindTheRightWaytoWorkTogetherSection from "@/components/sections/dedicated-teams/find-the-right-wayto-work-together";
import ReadBeforeYouHireSection from "@/components/sections/dedicated-teams/read-before-you-hire";
import FaqSection from "@/components/sections/dedicated-teams/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Dedicated Engineering Teams from $3,999/Engineer | RapidBrains"
  },
  "description": "Build a dedicated software engineering team that works only on your product: vetted engineers, a team lead and QA, assembled in 2–3 weeks, with payroll and compliance handled and one monthly invoice.",
  "alternates": {
    "canonical": "/dedicated-teams/"
  },
  "openGraph": {
    "title": "Dedicated Engineering Teams from $3,999/Engineer | RapidBrains",
    "description": "Build a dedicated software engineering team that works only on your product: vetted engineers, a team lead and QA, assembled in 2–3 weeks, with payroll and compliance handled and one monthly invoice.",
    "type": "website",
    "url": "/dedicated-teams/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Dedicated Engineering Teams from $3,999/Engineer | RapidBrains",
    "description": "Build a dedicated software engineering team that works only on your product: vetted engineers, a team lead and QA, assembled in 2–3 weeks, with payroll and compliance handled and one monthly invoice."
  }
};

export default function DedicatedTeamsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Solutions\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Dedicated Teams\"}]}"} />
      <div className="page">
        <SiteHeader current={[9]} />
        <main id="top">
          <DedicatedEngineeringTeamsBuiltAroundYourSection />
          <ClientTrustSection />
          <RapidbrainsPerformanceMetricsSection />
          <OnThisPageSection />
          <YourTeamWithoutTheHiringOverheadSection />
          <TalentSection />
          <RolesSection />
          <FromBriefToAShippingTeamSection />
          <VettingSection />
          <FromProductLaunchToLongTermSection />
          <ResultsSection />
          <FindTheRightWaytoWorkTogetherSection />
          <ReadBeforeYouHireSection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/9ae0504a.js", "/js/0f0050b4.js", "/js/03590e57.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
