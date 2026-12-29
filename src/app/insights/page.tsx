import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/insights-4e699f16.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/insights-22133c65.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/insights-1d05d796.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/shared-5164630d.css";
import "@/styles/site/insights-b899fad4.css";
import "@/styles/site/global-58cf8f9b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import InsightsForHiringAndBuildingGlobalSection from "@/components/sections/insights/insights-for-hiring-and-building-global";
import LibrarySection from "@/components/sections/insights/library";
import InplayerSection from "@/components/sections/insights/inplayer";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";
import InsightsBlogData from "@/components/blog/insights-blog-data";

export const metadata: Metadata = {
  "title": {
    "absolute": "Insights: Case Studies, Guides, Research & Hiring Resources | RapidBrains"
  },
  "description": "Case studies, blogs, whitepapers, podcast, videos, guides, hiring guides and FAQs on hiring developers and building global teams.",
  "alternates": {
    "canonical": "/insights/"
  },
  "openGraph": {
    "title": "Insights: Case Studies, Guides, Research & Hiring Resources | RapidBrains",
    "description": "Case studies, blogs, whitepapers, podcast, videos, guides, hiring guides and FAQs on hiring developers and building global teams.",
    "type": "website",
    "url": "/insights/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Insights: Case Studies, Guides, Research & Hiring Resources | RapidBrains",
    "description": "Case studies, blogs, whitepapers, podcast, videos, guides, hiring guides and FAQs on hiring developers and building global teams."
  }
};

export default function InsightsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Insights\"}]}"} />
      <div className="page">
        <SiteHeader current={[28, 29, 30, 31, 32, 33, 34, 35, 36]} />
        <main id="top" className="in-h-page">
          <InsightsForHiringAndBuildingGlobalSection />
          <LibrarySection />
          <InsightsBlogData />
        </main>
        <div className="sf-scrim" id="inScrim" />
        <div className="sf-modal in-modal" id="inModal" role="dialog" aria-modal="true" aria-label="Details">
          <button className="sf-x" type="button" id="inModalClose" aria-label="Close">
            ×
          </button>
          <div id="inModalBody" />
        </div>
        <InplayerSection />
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/9ae0504a.js", "/js/0f0050b4.js", "/js/364f1782.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
