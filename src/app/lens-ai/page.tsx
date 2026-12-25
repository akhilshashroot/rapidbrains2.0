import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/lens-ai-de4b8938.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-1c87a20c.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import TheIntelligenceBehindEveryRapidbrainsShortlistSection from "@/components/sections/lens-ai/the-intelligence-behind-every-rapidbrains-shortlist";
import WhatLensDoesSection from "@/components/sections/lens-ai/what-lens-does";
import HowSection from "@/components/sections/lens-ai/how";
import LensSearchSection from "@/components/sections/lens-ai/lens-search";
import ScoringSection from "@/components/sections/lens-ai/scoring";
import ScreeningSection from "@/components/sections/lens-ai/screening";
import MarketSection from "@/components/sections/lens-ai/market";
import CapabilitiesSection from "@/components/sections/lens-ai/capabilities";
import ContentSectionSection from "@/components/sections/lens-ai/content-section";
import ComparisonSection from "@/components/sections/lens-ai/comparison";
import CandidateDataHandledWithCareSection from "@/components/sections/lens-ai/candidate-data-handled-with-care";
import FaqSection from "@/components/sections/lens-ai/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "Lens AI: AI Talent Matching, Scoring and Screening | RapidBrains"
  },
  "description": "Lens AI is RapidBrains’ in-house talent intelligence engine: skill-aware search, 0–100 match scores, AI voice screening and talent market insight, with every shortlist recruiter-verified.",
  "alternates": {
    "canonical": "/lens-ai/"
  },
  "openGraph": {
    "title": "Lens AI: AI Talent Matching, Scoring and Screening | RapidBrains",
    "description": "Lens AI is RapidBrains’ in-house talent intelligence engine: skill-aware search, 0–100 match scores, AI voice screening and talent market insight, with every shortlist recruiter-verified.",
    "type": "website",
    "url": "/lens-ai/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Lens AI: AI Talent Matching, Scoring and Screening | RapidBrains",
    "description": "Lens AI is RapidBrains’ in-house talent intelligence engine: skill-aware search, 0–100 match scores, AI voice screening and talent market insight, with every shortlist recruiter-verified."
  }
};

export default function LensAIPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Products\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Lens AI\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Does AI decide who I hire?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Lens finds, scores and screens candidates; a RapidBrains recruiter reviews every profile before it reaches you, and you make the final decision.\"}}, {\"@type\": \"Question\", \"name\": \"How is the match score calculated?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It weighs skill match (70%), relevant experience (20%), education and certifications (5%) and career stability (5%) against your job description, and explains matched and missing skills.\"}}, {\"@type\": \"Question\", \"name\": \"What happens in the AI screening interview?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The candidate gets a private link, chooses a time, and answers five role-specific questions by voice. We receive the transcript, summary and scorecard for recruiter review.\"}}, {\"@type\": \"Question\", \"name\": \"Can I see the resumes in a consistent format?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Every profile is rebuilt into the RapidBrains format, so you compare candidates on the same structure.\"}}, {\"@type\": \"Question\", \"name\": \"Is Lens AI a third-party tool?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Lens AI is proprietary software built and maintained by our own engineering team. It uses selected AI services for language and voice processing.\"}}, {\"@type\": \"Question\", \"name\": \"Does Lens only search your existing talent pool?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. When the right person isn\\u2019t in our network yet, Lens builds targeted searches across public professional and developer profiles.\"}}]}"} />
      <div className="page">
        <SiteHeader />
        <main id="top">
          <TheIntelligenceBehindEveryRapidbrainsShortlistSection />
          <WhatLensDoesSection />
          <HowSection />
          <LensSearchSection />
          <ScoringSection />
          <ScreeningSection />
          <MarketSection />
          <CapabilitiesSection />
          <ContentSectionSection />
          <ComparisonSection />
          <CandidateDataHandledWithCareSection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/a90f2818.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
