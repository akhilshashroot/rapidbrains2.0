import "@/styles/site/shared-772a1ce3.css";
import "@/styles/site/shared-db3089b8.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/shared-5b607d9c.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/shared-cb2a02ab.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/shared-0eedf998.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/shared-fb180750.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/shared-742e4502.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-39d6111e.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import BrowseBySection from "@/components/sections/discover-expertise/browse-by";
import HireByExpertiseForTheWorkSection from "@/components/sections/discover-expertise/hire-by-expertise-for-the-work";
import PopularSection from "@/components/sections/discover-expertise/popular";
import TalentSection from "@/components/sections/discover-expertise/talent";
import IndexSection from "@/components/sections/discover-expertise/index";
import AnyExpertiseOnboardedIn24HoursSection from "@/components/sections/discover-expertise/any-expertise-onboarded-in-24-hours";
import BrowseAnotherWaySection from "@/components/sections/discover-expertise/browse-another-way";
import FaqSection from "@/components/sections/discover-expertise/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter2 from "@/components/layout/site-footer-2";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire by Expertise: Cloud, Security, Integrations & Modernisation | RapidBrains"
  },
  "description": "Hire specialists by expertise: cloud migration, cybersecurity, data engineering, payments, ERP and legacy modernisation. Proven project experience, onboarded in 24 hours.",
  "alternates": {
    "canonical": "/discover/expertise/"
  },
  "openGraph": {
    "title": "Hire by Expertise: Cloud, Security, Integrations & Modernisation | RapidBrains",
    "description": "Hire specialists by expertise: cloud migration, cybersecurity, data engineering, payments, ERP and legacy modernisation. Proven project experience, onboarded in 24 hours.",
    "type": "website",
    "url": "/discover/expertise/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire by Expertise: Cloud, Security, Integrations & Modernisation | RapidBrains",
    "description": "Hire specialists by expertise: cloud migration, cybersecurity, data engineering, payments, ERP and legacy modernisation. Proven project experience, onboarded in 24 hours."
  }
};

export default function DiscoverBrowseByExpertisePage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Discover\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Browse by Expertise\",\"item\":\"https://www.rapidbrains.com/discover/expertise\"}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How is expertise different from technology?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Technology is the tool; expertise is the outcome. A cloud migration specialist knows AWS, but has also planned cutovers, managed downtime and handed over a working platform.\"}},{\"@type\":\"Question\",\"name\":\"How do you verify expertise?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We review past projects with references, then run a scenario task based on a real problem, such as planning a migration or triaging a security finding.\"}},{\"@type\":\"Question\",\"name\":\"Can a specialist work alongside my team?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Specialists can join your team as hands-on contributors, lead a workstream, or advise your engineers for a set number of hours each week.\"}},{\"@type\":\"Question\",\"name\":\"Can I hire for a short, fixed project?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Audits, migrations and integrations are often 4 to 12 weeks. You can extend or wind down at any point.\"}},{\"@type\":\"Question\",\"name\":\"What do specialists cost?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Rates range from $25 to $108 an hour, depending on where the specialist is based, the expertise and seniority. Security and modernisation work sits at the higher end.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[3]} />
        <BrowseBySection />
        <template />
        <main id="top">
          <HireByExpertiseForTheWorkSection />
          <PopularSection />
          <TalentSection />
          <IndexSection />
          <AnyExpertiseOnboardedIn24HoursSection />
          <BrowseAnotherWaySection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter2 />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/6f5db5de.js", "/js/0a52c94e.js", "/js/27223ab1.js", "/js/6ae4bd67.js", "/js/e975382b.js", "/js/c9271cb2.js"]} />
    </>
  );
}
