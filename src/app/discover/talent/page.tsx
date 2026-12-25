import "@/styles/site/discover-talent-888173fb.css";
import "@/styles/site/shared-db3089b8.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/shared-5b607d9c.css";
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
import BrowseBySection from "@/components/sections/discover-talent/browse-by";
import BrowseVettedTalentReadyToStartSection from "@/components/sections/discover-talent/browse-vetted-talent-ready-to-start";
import PopularSection from "@/components/sections/discover-talent/popular";
import TalentSection from "@/components/sections/discover-talent/talent";
import IndexSection from "@/components/sections/discover-talent/index";
import AnyTalentOnboardedIn24HoursSection from "@/components/sections/discover-talent/any-talent-onboarded-in-24-hours";
import BrowseAnotherWaySection from "@/components/sections/discover-talent/browse-another-way";
import FaqSection from "@/components/sections/discover-talent/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter3 from "@/components/layout/site-footer-3";

export const metadata: Metadata = {
  "title": {
    "absolute": "Browse Vetted Talent: Profiles Ready to Start | RapidBrains"
  },
  "description": "Browse vetted engineers, data specialists and designers with live availability and rates. Contract, dedicated or permanent, onboarded in 24 hours with built-in EOR.",
  "alternates": {
    "canonical": "/discover/talent/"
  },
  "openGraph": {
    "title": "Browse Vetted Talent: Profiles Ready to Start | RapidBrains",
    "description": "Browse vetted engineers, data specialists and designers with live availability and rates. Contract, dedicated or permanent, onboarded in 24 hours with built-in EOR.",
    "type": "website",
    "url": "/discover/talent/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Browse Vetted Talent: Profiles Ready to Start | RapidBrains",
    "description": "Browse vetted engineers, data specialists and designers with live availability and rates. Contract, dedicated or permanent, onboarded in 24 hours with built-in EOR."
  }
};

export default function DiscoverBrowseByTalentPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Discover\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Browse by Talent\",\"item\":\"https://www.rapidbrains.com/discover/talent\"}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How are profiles vetted?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every person passes 5-stage vetting: CV and identity checks, a technical assessment, a live coding or case interview, an English and communication review, and reference checks.\"}},{\"@type\":\"Question\",\"name\":\"How up to date is availability?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Availability is confirmed with each person at least weekly. Profiles marked “Available now” have confirmed they can start within 48 hours.\"}},{\"@type\":\"Question\",\"name\":\"Can I interview someone before hiring?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. You can interview any shortlisted profile, usually on the same or next working day, in your own format.\"}},{\"@type\":\"Question\",\"name\":\"Is there a trial or replacement guarantee?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every engagement starts with a risk-free trial period. If the fit isn’t right, we replace the person at no extra cost.\"}},{\"@type\":\"Question\",\"name\":\"What do the rates include?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Hourly rates are all-inclusive: salary, benefits, local compliance, equipment and our fee. There are no placement or setup charges.\"}}]}"} />
      <div className="page">
        <SiteHeader />
        <BrowseBySection />
        <template />
        <main id="top">
          <BrowseVettedTalentReadyToStartSection />
          <PopularSection />
          <TalentSection />
          <IndexSection />
          <AnyTalentOnboardedIn24HoursSection />
          <BrowseAnotherWaySection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter3 />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/6f5db5de.js", "/js/79e407a9.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
