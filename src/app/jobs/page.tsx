import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-5b5060ee.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/jobs-b5e961ad.css";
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
import RemoteTechJobsWithTeamsWorldwideSection from "@/components/sections/jobs/remote-tech-jobs-with-teams-worldwide";
import JobsSection from "@/components/sections/jobs/jobs";
import AlertsSection from "@/components/sections/jobs/alerts";
import ApplyOnceGetMatchedAgainAndSection from "@/components/sections/jobs/apply-once-get-matched-again-and";
import SkillsSection from "@/components/sections/jobs/skills";
import RatesSection from "@/components/sections/jobs/rates";
import FaqSection from "@/components/sections/jobs/faq";
import Callback2Section from "@/components/common/callback-2";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Remote Tech Jobs: Contract & Full-time Developer Roles | RapidBrains"
  },
  "description": "Find remote contract and full-time tech jobs with companies in Germany, Europe, the US and worldwide. Get vetted once, apply with one profile, and get paid monthly with payroll handled.",
  "alternates": {
    "canonical": "/jobs/"
  },
  "openGraph": {
    "title": "Remote Tech Jobs: Contract & Full-time Developer Roles | RapidBrains",
    "description": "Find remote contract and full-time tech jobs with companies in Germany, Europe, the US and worldwide. Get vetted once, apply with one profile, and get paid monthly with payroll handled.",
    "type": "website",
    "url": "/jobs/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Remote Tech Jobs: Contract & Full-time Developer Roles | RapidBrains",
    "description": "Find remote contract and full-time tech jobs with companies in Germany, Europe, the US and worldwide. Get vetted once, apply with one profile, and get paid monthly with payroll handled."
  }
};

export default function OpenJobsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Candidates\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Open Jobs\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Do I need to pass vetting before I apply?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. You can apply to any open role. If you are not yet vetted, your application starts our 5-stage vetting, and you only do it once for every future role.\"}}, {\"@type\": \"Question\", \"name\": \"Are these jobs fully remote?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Most roles are remote. Each job shows the time-zone overlap the client expects, for example four shared hours with CET or US Eastern.\"}}, {\"@type\": \"Question\", \"name\": \"How will I be paid?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Contract talent is paid monthly in local currency. Full-time roles can be employed through our Employer of Record, with local payroll and statutory benefits.\"}}, {\"@type\": \"Question\", \"name\": \"How long does the process take?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Vetting usually takes 5\\u201310 days. After that, many roles move from first interview to offer within one to two weeks.\"}}, {\"@type\": \"Question\", \"name\": \"Is there a fee to join or apply?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. RapidBrains is free for candidates. Clients pay us, never you.\"}}, {\"@type\": \"Question\", \"name\": \"What if I don\\u2019t see a role that fits?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Create your profile and set job alerts. Our talent partners match you as new roles open, often before they are posted.\"}}]}"} />
      <div className="page">
        <SiteHeader />
        <main id="top">
          <RemoteTechJobsWithTeamsWorldwideSection />
          <JobsSection />
          <AlertsSection />
          <ApplyOnceGetMatchedAgainAndSection />
          <SkillsSection />
          <RatesSection />
          <FaqSection />
          <div className="jb-scrim" id="jbScrim" />
          <aside className="jb-drawer" id="jbDrawer" role="dialog" aria-modal="true" aria-label="Job details">
            <button className="jb-x" type="button" id="jbClose" aria-label="Close">
              ×
            </button>
            <div id="jbDetail" />
          </aside>
        </main>
        <Callback2Section />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/d17ac684.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
