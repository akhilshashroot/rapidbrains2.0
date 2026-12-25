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
import BrowseBySection from "@/components/sections/discover-roles/browse-by";
import HireByRoleFrom500kVettedSection from "@/components/sections/discover-roles/hire-by-role-from-500k-vetted";
import PopularSection from "@/components/sections/discover-roles/popular";
import TalentSection from "@/components/sections/discover-roles/talent";
import IndexSection from "@/components/sections/discover-roles/index";
import AnyRoleOnboardedIn24HoursSection from "@/components/sections/discover-roles/any-role-onboarded-in-24-hours";
import BrowseAnotherWaySection from "@/components/sections/discover-roles/browse-another-way";
import FaqSection from "@/components/sections/discover-roles/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter2 from "@/components/layout/site-footer-2";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire by Role: Engineers, Data, DevOps, Leads & Designers | RapidBrains"
  },
  "description": "Hire vetted engineers, data and DevOps specialists, tech leads, architects and designers by role. See available talent and starting rates, onboarded in 24 hours.",
  "alternates": {
    "canonical": "/discover/roles/"
  },
  "openGraph": {
    "title": "Hire by Role: Engineers, Data, DevOps, Leads & Designers | RapidBrains",
    "description": "Hire vetted engineers, data and DevOps specialists, tech leads, architects and designers by role. See available talent and starting rates, onboarded in 24 hours.",
    "type": "website",
    "url": "/discover/roles/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire by Role: Engineers, Data, DevOps, Leads & Designers | RapidBrains",
    "description": "Hire vetted engineers, data and DevOps specialists, tech leads, architects and designers by role. See available talent and starting rates, onboarded in 24 hours."
  }
};

export default function DiscoverBrowseByRolePage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Discover\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Browse by Role\",\"item\":\"https://www.rapidbrains.com/discover/roles\"}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Which seniority levels can I hire?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Junior, mid-level, senior, lead and principal. Each role page shows sample profiles and rates for every level.\"}},{\"@type\":\"Question\",\"name\":\"What is each role vetted on?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Beyond tools, we assess the responsibilities of the role: system design for architects, code review and mentoring for tech leads, test strategy for QA, and facilitation for Scrum Masters.\"}},{\"@type\":\"Question\",\"name\":\"Can I hire a tech lead together with a team?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Many clients start with a tech lead, then add engineers, QA and a Scrum Master as a dedicated team that the lead runs day to day.\"}},{\"@type\":\"Question\",\"name\":\"Can I hire for part-time roles?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Architects, designers and Scrum Masters are often hired for 20 hours a week or less. Engineering roles can also start part-time.\"}},{\"@type\":\"Question\",\"name\":\"How do rates differ by role?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Rates depend on role, seniority and location. QA and frontend roles start lower; architects, ML engineers and tech leads start higher. Each role page lists sample rates.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[2]} />
        <BrowseBySection />
        <template />
        <main id="top">
          <HireByRoleFrom500kVettedSection />
          <PopularSection />
          <TalentSection />
          <IndexSection />
          <AnyRoleOnboardedIn24HoursSection />
          <BrowseAnotherWaySection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter2 />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/6f5db5de.js", "/js/75ed0dc7.js", "/js/27223ab1.js", "/js/6ae4bd67.js", "/js/e975382b.js", "/js/c9271cb2.js"]} />
    </>
  );
}
