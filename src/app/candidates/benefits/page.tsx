import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-5b5060ee.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/candidates-benefits-cde98eca.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/shared-415f7cce.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-1c87a20c.css";
import "@/styles/site/global-ded8831b.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import DoYourBestWorkForTeamsSection from "@/components/sections/candidates-benefits/do-your-best-work-for-teams";
import WhySection from "@/components/sections/candidates-benefits/why";
import BenefitsSection from "@/components/sections/candidates-benefits/benefits";
import WhoSection from "@/components/sections/candidates-benefits/who";
import HowSection from "@/components/sections/candidates-benefits/how";
import ContentSectionSection from "@/components/sections/candidates-benefits/content-section";
import FaqSection from "@/components/sections/candidates-benefits/faq";
import Callback2Section from "@/components/common/callback-2";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Why Join RapidBrains: Remote Tech Jobs, Paid Monthly | Candidate Benefits"
  },
  "description": "Join RapidBrains to work remotely with vetted companies worldwide. Get vetted once, get matched to roles that fit, and get paid monthly in your local currency. Free for candidates.",
  "alternates": {
    "canonical": "/candidates/benefits/"
  },
  "openGraph": {
    "title": "Why Join RapidBrains: Remote Tech Jobs, Paid Monthly | Candidate Benefits",
    "description": "Join RapidBrains to work remotely with vetted companies worldwide. Get vetted once, get matched to roles that fit, and get paid monthly in your local currency. Free for candidates.",
    "type": "website",
    "url": "/candidates/benefits/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Why Join RapidBrains: Remote Tech Jobs, Paid Monthly | Candidate Benefits",
    "description": "Join RapidBrains to work remotely with vetted companies worldwide. Get vetted once, get matched to roles that fit, and get paid monthly in your local currency. Free for candidates."
  }
};

export default function CandidateBenefitsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Candidates\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Benefits\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Is it free to join RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Joining, vetting and placement are free for candidates. Clients pay us, never you.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need to be in a specific country?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. We place talent from 85+ countries. Each role lists the working hours the client needs.\"}}, {\"@type\": \"Question\", \"name\": \"How do I get paid?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Monthly, in your local currency. Contract talent is paid through RapidBrains; full-time roles can be employed through our Employer of Record with local benefits.\"}}, {\"@type\": \"Question\", \"name\": \"What experience do I need?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Usually at least 3 years of commercial experience in your skill and good written and spoken English.\"}}, {\"@type\": \"Question\", \"name\": \"Can I work part-time?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Many roles are part-time or hourly. Set your availability in your profile and we match you accordingly.\"}}]}"} />
      <div className="page">
        <SiteHeader />
        <main id="top">
          <DoYourBestWorkForTeamsSection />
          <WhySection />
          <BenefitsSection />
          <WhoSection />
          <HowSection />
          <ContentSectionSection />
          <FaqSection />
        </main>
        <Callback2Section />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/7f94852d.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
