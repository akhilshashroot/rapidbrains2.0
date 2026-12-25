import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-79ac014e.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/case-study-b2a81ad4.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import HowAGermanPharmaceuticalLeaderScaledSection from "@/components/sections/case-study/how-a-german-pharmaceutical-leader-scaled";
import SectionBlockSection from "@/components/sections/case-study/section-block";
import FromExperimentalAiToEnterpriseScaleSection from "@/components/sections/case-study/from-experimental-ai-to-enterprise-scale";
import RelatedStoriesSection from "@/components/sections/case-study/related-stories";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Case Study: How a German pharmaceutical leader scaled production AI, data and MLOps engineering | RapidBrains"
  },
  "description": "See how companies scale engineering, AI and data teams with RapidBrains.",
  "alternates": {
    "canonical": "/case-study/"
  },
  "openGraph": {
    "title": "Case Study: How a German pharmaceutical leader scaled production AI, data and MLOps engineering | RapidBrains",
    "description": "See how companies scale engineering, AI and data teams with RapidBrains.",
    "type": "article",
    "url": "/case-study/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Case Study: How a German pharmaceutical leader scaled production AI, data and MLOps engineering | RapidBrains",
    "description": "See how companies scale engineering, AI and data teams with RapidBrains."
  }
};

export default function CaseStudyPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <div className="page">
        <SiteHeader />
        <main id="cs">
          <HowAGermanPharmaceuticalLeaderScaledSection />
          <SectionBlockSection />
          <FromExperimentalAiToEnterpriseScaleSection />
          <RelatedStoriesSection />
        </main>
        <template />
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/f3872817.js", "/js/0225c0fd.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
