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
import PermanentTechHiresForAOneSection from "@/components/sections/hire-permanently/permanent-tech-hires-for-a-one";
import ClientTrustSection from "@/components/common/client-trust";
import RapidbrainsPerformanceMetricsSection from "@/components/sections/hire-permanently/rapidbrains-performance-metrics";
import OnThisPageSection from "@/components/sections/hire-permanently/on-this-page";
import FasterShortlistsAFairerFeeSection from "@/components/sections/hire-permanently/faster-shortlists-a-fairer-fee";
import TalentSection from "@/components/sections/hire-permanently/talent";
import RolesSection from "@/components/sections/hire-permanently/roles";
import FromBriefToAcceptedOfferInSection from "@/components/sections/hire-permanently/from-brief-to-accepted-offer-in";
import VettingSection from "@/components/sections/hire-permanently/vetting";
import WhatTeamsUsePermanentHiringToSection from "@/components/sections/hire-permanently/what-teams-use-permanent-hiring-to";
import ResultsSection from "@/components/sections/hire-permanently/results";
import FindTheRightWaytoWorkTogetherSection from "@/components/sections/hire-permanently/find-the-right-wayto-work-together";
import ReadBeforeYouHireSection from "@/components/sections/hire-permanently/read-before-you-hire";
import FaqSection from "@/components/sections/hire-permanently/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Permanent Tech Recruitment: 9% Fee, Vetted Shortlists in Days | RapidBrains"
  },
  "description": "Hire permanent developers, engineers and tech leaders for your own payroll. Pre-vetted shortlists in days, a one-time 9% fee, paid only when you hire, with a replacement guarantee.",
  "alternates": {
    "canonical": "/hire-permanently/"
  },
  "openGraph": {
    "title": "Permanent Tech Recruitment: 9% Fee, Vetted Shortlists in Days | RapidBrains",
    "description": "Hire permanent developers, engineers and tech leaders for your own payroll. Pre-vetted shortlists in days, a one-time 9% fee, paid only when you hire, with a replacement guarantee.",
    "type": "website",
    "url": "/hire-permanently/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Permanent Tech Recruitment: 9% Fee, Vetted Shortlists in Days | RapidBrains",
    "description": "Hire permanent developers, engineers and tech leaders for your own payroll. Pre-vetted shortlists in days, a one-time 9% fee, paid only when you hire, with a replacement guarantee."
  }
};

export default function HirePermanentlyPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Solutions\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Hire Permanently\"}]}"} />
      <div className="page">
        <SiteHeader current={[8]} />
        <main id="top">
          <PermanentTechHiresForAOneSection />
          <ClientTrustSection />
          <RapidbrainsPerformanceMetricsSection />
          <OnThisPageSection />
          <FasterShortlistsAFairerFeeSection />
          <TalentSection />
          <RolesSection />
          <FromBriefToAcceptedOfferInSection />
          <VettingSection />
          <WhatTeamsUsePermanentHiringToSection />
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
      <PageScripts scripts={["/js/9ae0504a.js", "/js/0f0050b4.js", "/js/ddf65d2b.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
