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
import BrowseBySection from "@/components/sections/discover-technology/browse-by";
import HireByTechnologyFrom500kVettedSection from "@/components/sections/discover-technology/hire-by-technology-from-500k-vetted";
import PopularSection from "@/components/sections/discover-technology/popular";
import TalentSection from "@/components/sections/discover-technology/talent";
import IndexSection from "@/components/sections/discover-technology/index";
import HowSection from "@/components/sections/discover-technology/how";
import OtherSection from "@/components/sections/discover-technology/other";
import FaqSection from "@/components/sections/discover-technology/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter2 from "@/components/layout/site-footer-2";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire Developers by Technology: 40+ Stacks, 500k+ Vetted Talents | RapidBrains"
  },
  "description": "Browse vetted developers by technology: React, Python, Java, AWS, AI and 40+ more. See available talent, starting rates and get talent onboarded in 24 hours.",
  "alternates": {
    "canonical": "/discover/technology/"
  },
  "openGraph": {
    "title": "Hire Developers by Technology: 40+ Stacks, 500k+ Vetted Talents | RapidBrains",
    "description": "Browse vetted developers by technology: React, Python, Java, AWS, AI and 40+ more. See available talent, starting rates and get talent onboarded in 24 hours.",
    "type": "website",
    "url": "/discover/technology/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire Developers by Technology: 40+ Stacks, 500k+ Vetted Talents | RapidBrains",
    "description": "Browse vetted developers by technology: React, Python, Java, AWS, AI and 40+ more. See available talent, starting rates and get talent onboarded in 24 hours."
  }
};

export default function DiscoverBrowseByTechnologyPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Discover\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Browse by Technology\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Which technologies can I hire for?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Every major language, framework, cloud and platform, plus 500+ niche skills. If a technology isn\\u2019t listed here, tell us and we\\u2019ll match you from the wider network.\"}}, {\"@type\": \"Question\", \"name\": \"How fast can someone start?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Talent can be onboarded within 24 hours of your brief: matched with pre-vetted, available profiles, interviewed the same day, and set up with contract, NDA and access by hour 24.\"}}, {\"@type\": \"Question\", \"name\": \"What does it cost?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Rates are all-inclusive and range from $25 to $108 an hour, depending on where the talent is based, the technology and seniority. Each technology page shows sample rates by seniority.\"}}, {\"@type\": \"Question\", \"name\": \"How are developers vetted for a specific technology?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Every profile passes our 5-stage vetting, including a hands-on technical assessment in that technology, scored by senior practitioners.\"}}, {\"@type\": \"Question\", \"name\": \"Can I hire for several technologies at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Hire individuals on demand, or build a dedicated team that covers your full stack with its own tech lead.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[1]} />
        <BrowseBySection />
        <template />
        <main id="top">
          <HireByTechnologyFrom500kVettedSection />
          <PopularSection />
          <TalentSection />
          <IndexSection />
          <HowSection />
          <OtherSection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter2 />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/6f5db5de.js", "/js/3aa1353a.js", "/js/27223ab1.js", "/js/6ae4bd67.js", "/js/e975382b.js", "/js/c9271cb2.js"]} />
    </>
  );
}
