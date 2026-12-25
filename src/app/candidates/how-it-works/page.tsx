import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-5b5060ee.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/candidates-how-it-works-44db9065.css";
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
import FromApplicationToYourFirstProjectSection from "@/components/sections/candidates-how-it-works/from-application-to-your-first-project";
import StagesSection from "@/components/sections/candidates-how-it-works/stages";
import VettingSection from "@/components/sections/candidates-how-it-works/vetting";
import TalentWhoWentThroughTheProcessSection from "@/components/sections/candidates-how-it-works/talent-who-went-through-the-process";
import WeStayWithYouAfterTheSection from "@/components/sections/candidates-how-it-works/we-stay-with-you-after-the";
import TipsToPassVettingFirstTimeSection from "@/components/sections/candidates-how-it-works/tips-to-pass-vetting-first-time";
import FaqSection from "@/components/sections/candidates-how-it-works/faq";
import Callback2Section from "@/components/common/callback-2";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "How It Works for Candidates: Apply, Get Vetted, Get Matched | RapidBrains"
  },
  "description": "How RapidBrains works for candidates: apply once, complete a 5-stage vetting of about 4–5 hours, get matched to remote roles and get paid monthly, with a talent partner supporting you.",
  "alternates": {
    "canonical": "/candidates/how-it-works/"
  },
  "openGraph": {
    "title": "How It Works for Candidates: Apply, Get Vetted, Get Matched | RapidBrains",
    "description": "How RapidBrains works for candidates: apply once, complete a 5-stage vetting of about 4–5 hours, get matched to remote roles and get paid monthly, with a talent partner supporting you.",
    "type": "website",
    "url": "/candidates/how-it-works/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "How It Works for Candidates: Apply, Get Vetted, Get Matched | RapidBrains",
    "description": "How RapidBrains works for candidates: apply once, complete a 5-stage vetting of about 4–5 hours, get matched to remote roles and get paid monthly, with a talent partner supporting you."
  }
};

export default function CandidateHowItWorksPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Candidates\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"How It Works\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How long does the whole process take?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Usually 2\\u20133 weeks from application to your first client introduction. Vetting itself takes 5\\u201310 days, depending on your availability.\"}}, {\"@type\": \"Question\", \"name\": \"Can I retake the vetting if I don\\u2019t pass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. You can reapply after 6 months [confirm], and we share feedback on what to improve.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need to repeat vetting for each job?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. You are vetted once. Your results stay on your profile and count for every future role.\"}}, {\"@type\": \"Question\", \"name\": \"Who will I speak with during vetting?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A recruiter for the communication check and a senior engineer in your field for the technical interview.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if a client doesn\\u2019t select me?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing is lost. You stay in the network and we keep matching you to new roles that fit your profile.\"}}, {\"@type\": \"Question\", \"name\": \"Who do I contact once I start a role?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Your talent partner. They check in regularly and help with contracts, pay, leave and any issues with the client.\"}}]}"} />
      <div className="page">
        <SiteHeader />
        <main id="top">
          <FromApplicationToYourFirstProjectSection />
          <StagesSection />
          <VettingSection />
          <TalentWhoWentThroughTheProcessSection />
          <WeStayWithYouAfterTheSection />
          <TipsToPassVettingFirstTimeSection />
          <FaqSection />
        </main>
        <Callback2Section />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/91b47a31.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
