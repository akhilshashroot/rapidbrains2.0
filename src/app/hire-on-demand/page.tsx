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
import HireVettedContractDevelopersInAsSection from "@/components/sections/hire-on-demand/hire-vetted-contract-developers-in-as";
import ClientTrustSection from "@/components/common/client-trust";
import RapidbrainsPerformanceMetricsSection from "@/components/sections/hire-on-demand/rapidbrains-performance-metrics";
import OnThisPageSection from "@/components/sections/hire-on-demand/on-this-page";
import FastFlexibleAndFullyHandledSection from "@/components/sections/hire-on-demand/fast-flexible-and-fully-handled";
import TalentSection from "@/components/sections/hire-on-demand/talent";
import RolesSection from "@/components/sections/hire-on-demand/roles";
import FromHiringBriefToOnboardingInSection from "@/components/sections/hire-on-demand/from-hiring-brief-to-onboarding-in";
import VettingSection from "@/components/sections/hire-on-demand/vetting";
import WhenFlexibleEngineeringTalentMakesTheSection from "@/components/sections/hire-on-demand/when-flexible-engineering-talent-makes-the";
import ResultsSection from "@/components/sections/hire-on-demand/results";
import FindTheRightWaytoWorkTogetherSection from "@/components/sections/hire-on-demand/find-the-right-wayto-work-together";
import ReadBeforeYouHireSection from "@/components/sections/hire-on-demand/read-before-you-hire";
import FaqSection from "@/components/sections/hire-on-demand/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire on Demand: Contract Developers Onboarded in 24 Hours | RapidBrains"
  },
  "description": "Hire vetted contract developers and technology professionals by the hour, part-time or full-time. Talent onboarded in 24 hours, with all-inclusive hourly rates based on location, with payroll and compliance handled in 85+ countries.",
  "alternates": {
    "canonical": "/hire-on-demand/"
  },
  "openGraph": {
    "title": "Hire on Demand: Contract Developers Onboarded in 24 Hours | RapidBrains",
    "description": "Hire vetted contract developers and technology professionals by the hour, part-time or full-time. Talent onboarded in 24 hours, with all-inclusive hourly rates based on location, with payroll and compliance handled in 85+ countries.",
    "type": "website",
    "url": "/hire-on-demand/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire on Demand: Contract Developers Onboarded in 24 Hours | RapidBrains",
    "description": "Hire vetted contract developers and technology professionals by the hour, part-time or full-time. Talent onboarded in 24 hours, with all-inclusive hourly rates based on location, with payroll and compliance handled in 85+ countries."
  }
};

export default function HireOnDemandPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Solutions\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Hire on Demand\"}]}"} />
      <div className="page">
        <SiteHeader current={[6]} />
        <main id="top">
          <HireVettedContractDevelopersInAsSection />
          <ClientTrustSection />
          <RapidbrainsPerformanceMetricsSection />
          <OnThisPageSection />
          <FastFlexibleAndFullyHandledSection />
          <TalentSection />
          <RolesSection />
          <FromHiringBriefToOnboardingInSection />
          <VettingSection />
          <WhenFlexibleEngineeringTalentMakesTheSection />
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
      <PageScripts scripts={["/js/9ae0504a.js", "/js/0f0050b4.js", "/js/cbfd236b.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
