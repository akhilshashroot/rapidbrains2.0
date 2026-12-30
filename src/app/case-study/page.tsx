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
import { getPageMeta } from "@/lib/page-meta.server";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import CaseStudyView from "@/components/sections/case-study/case-study-view";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

// Title and description come from the CRM. Rebuilt at once after an edit there (src/app/api/refresh), and every 5 minutes.
export const revalidate = 300;

export const generateMetadata = () => getPageMeta("/case-study/", "article");

export default function CaseStudyPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <div className="page">
        <SiteHeader />
        <main id="cs">
          <CaseStudyView />
        </main>
        <template />
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/0225c0fd.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
