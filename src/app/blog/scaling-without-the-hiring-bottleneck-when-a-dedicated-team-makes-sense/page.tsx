import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-79ac014e.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/shared-280fb78f.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import ScalingWithoutTheHiringBottleneckWhenSection from "@/components/sections/blog-scaling-without-the-hiring-bottleneck-when-a-dedicated-team-makes-sense/scaling-without-the-hiring-bottleneck-when";
import TheHiddenTaxOfTheTraditionalSection from "@/components/sections/blog-scaling-without-the-hiring-bottleneck-when-a-dedicated-team-makes-sense/the-hidden-tax-of-the-traditional";
import YouMightAlsoLikeSection from "@/components/sections/blog-scaling-without-the-hiring-bottleneck-when-a-dedicated-team-makes-sense/you-might-also-like";
import ContentSectionSection from "@/components/common/content-section";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Scaling Without the Hiring Bottleneck: When a Dedicated Team Makes Sense | RapidBrains"
  },
  "description": "Technical roles take a median of 75 days to fill. See when a dedicated development team makes strategic sense, how it compares with other models, and when it does not fit.",
  "alternates": {
    "canonical": "/blog/scaling-without-the-hiring-bottleneck-when-a-dedicated-team-makes-sense/"
  },
  "openGraph": {
    "title": "Scaling Without the Hiring Bottleneck: When a Dedicated Team Makes Sense | RapidBrains",
    "description": "Technical roles take a median of 75 days to fill. See when a dedicated development team makes strategic sense, how it compares with other models, and when it does not fit.",
    "type": "article",
    "url": "/blog/scaling-without-the-hiring-bottleneck-when-a-dedicated-team-makes-sense/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Scaling Without the Hiring Bottleneck: When a Dedicated Team Makes Sense | RapidBrains",
    "description": "Technical roles take a median of 75 days to fill. See when a dedicated development team makes strategic sense, how it compares with other models, and when it does not fit."
  }
};

export default function BlogScalingWithoutTheHiringBottleneckPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Insights\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Blogs\"}, {\"@type\": \"ListItem\", \"position\": 4, \"name\": \"Scaling Without the Hiring Bottleneck: When a Dedicated Team Makes Sense\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BlogPosting\", \"headline\": \"Scaling Without the Hiring Bottleneck: When a Dedicated Team Makes Sense\", \"description\": \"Technical roles take a median of 75 days to fill. See when a dedicated development team makes strategic sense, how it compares with other models, and when it does not fit.\", \"image\": \"https://api.grow.haassh.com/storage/blog/10_Dec_RB_Blog_f29ad699.webp\", \"datePublished\": \"2026-12-10\", \"dateModified\": \"2026-12-10\", \"author\": {\"@type\": \"Person\", \"name\": \"Treasa Antony Thoppil\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"RapidBrains\"}, \"mainEntityOfPage\": \"https://www.rapidbrains.com/blog/scaling-without-the-hiring-bottleneck-when-a-dedicated-team-makes-sense\"}"} />
      <div className="page">
        <SiteHeader />
        <main id="top">
          <div className="bp-progress" aria-hidden="true">
            <i id="bpBar" />
          </div>
          <ScalingWithoutTheHiringBottleneckWhenSection />
          <TheHiddenTaxOfTheTraditionalSection />
          <YouMightAlsoLikeSection />
          <ContentSectionSection />
        </main>
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/d780dcd0.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
