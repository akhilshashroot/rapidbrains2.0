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
import BrowseBySection from "@/components/sections/discover-industries/browse-by";
import TalentThatAlreadyKnowsYourIndustrySection from "@/components/sections/discover-industries/talent-that-already-knows-your-industry";
import PopularSection from "@/components/sections/discover-industries/popular";
import TalentSection from "@/components/sections/discover-industries/talent";
import IndexSection from "@/components/sections/discover-industries/index";
import AnyIndustryOnboardedIn24HoursSection from "@/components/sections/discover-industries/any-industry-onboarded-in-24-hours";
import BrowseAnotherWaySection from "@/components/sections/discover-industries/browse-another-way";
import FaqSection from "@/components/sections/discover-industries/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter2 from "@/components/layout/site-footer-2";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire Talent by Industry: Fintech, Healthcare, SaaS & More | RapidBrains"
  },
  "description": "Hire engineers who already know your industry: fintech, healthcare, SaaS, automotive, energy and more. Domain-checked talent for Germany, the US and Europe, onboarded in 24 hours.",
  "alternates": {
    "canonical": "/discover/industries/"
  },
  "openGraph": {
    "title": "Hire Talent by Industry: Fintech, Healthcare, SaaS & More | RapidBrains",
    "description": "Hire engineers who already know your industry: fintech, healthcare, SaaS, automotive, energy and more. Domain-checked talent for Germany, the US and Europe, onboarded in 24 hours.",
    "type": "website",
    "url": "/discover/industries/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire Talent by Industry: Fintech, Healthcare, SaaS & More | RapidBrains",
    "description": "Hire engineers who already know your industry: fintech, healthcare, SaaS, automotive, energy and more. Domain-checked talent for Germany, the US and Europe, onboarded in 24 hours."
  }
};

export default function DiscoverBrowseByIndustryPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Discover\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Browse by Industry\",\"item\":\"https://www.rapidbrains.com/discover/industries\"}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How do you check industry experience?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We verify past projects in your sector through references and a domain interview, for example payment flows for fintech or clinical data handling for healthcare.\"}},{\"@type\":\"Question\",\"name\":\"Can you staff regulated industries?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Talent for banking, insurance, healthcare and energy is briefed on the relevant standards, and we document access, training and approvals for your audit trail.\"}},{\"@type\":\"Question\",\"name\":\"How are NDAs and data access handled?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every person signs an NDA and a data processing agreement before access. We can work inside your VPN, virtual desktops or other controlled environments.\"}},{\"@type\":\"Question\",\"name\":\"Do you follow German and EU standards?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Contracts follow German and EU law, including GDPR. For clients in Germany we support BSI, KRITIS and works council requirements; for the US we support HIPAA and SOC 2.\"}},{\"@type\":\"Question\",\"name\":\"Can I combine industry and technology?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Most searches do: for example, React engineers with fintech experience, or data engineers who have worked with HL7 FHIR.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[4]} />
        <BrowseBySection />
        <template />
        <main id="top">
          <TalentThatAlreadyKnowsYourIndustrySection />
          <PopularSection />
          <TalentSection />
          <IndexSection />
          <AnyIndustryOnboardedIn24HoursSection />
          <BrowseAnotherWaySection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter2 />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/6f5db5de.js", "/js/9fe8f056.js", "/js/27223ab1.js", "/js/6ae4bd67.js", "/js/e975382b.js", "/js/c9271cb2.js"]} />
    </>
  );
}
