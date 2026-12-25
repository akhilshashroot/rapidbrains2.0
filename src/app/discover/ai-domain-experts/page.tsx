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
import BrowseBySection from "@/components/sections/discover-ai-domain-experts/browse-by";
import AiSpecialistsForTheProblemYouSection from "@/components/sections/discover-ai-domain-experts/ai-specialists-for-the-problem-you";
import PopularSection from "@/components/sections/discover-ai-domain-experts/popular";
import TalentSection from "@/components/sections/discover-ai-domain-experts/talent";
import IndexSection from "@/components/sections/discover-ai-domain-experts/index";
import AnyAiSpecialismOnboardedIn24Section from "@/components/sections/discover-ai-domain-experts/any-ai-specialism-onboarded-in-24";
import BrowseAnotherWaySection from "@/components/sections/discover-ai-domain-experts/browse-another-way";
import FaqSection from "@/components/sections/discover-ai-domain-experts/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter2 from "@/components/layout/site-footer-2";

export const metadata: Metadata = {
  "title": {
    "absolute": "Hire AI Domain Experts: LLMs, Vision, MLOps & Governance | RapidBrains"
  },
  "description": "Hire AI specialists for LLM apps, RAG, agents, computer vision, MLOps and AI governance. Assessed on shipped projects, EU AI Act aware, onboarded in 24 hours.",
  "alternates": {
    "canonical": "/discover/ai-domain-experts/"
  },
  "openGraph": {
    "title": "Hire AI Domain Experts: LLMs, Vision, MLOps & Governance | RapidBrains",
    "description": "Hire AI specialists for LLM apps, RAG, agents, computer vision, MLOps and AI governance. Assessed on shipped projects, EU AI Act aware, onboarded in 24 hours.",
    "type": "website",
    "url": "/discover/ai-domain-experts/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hire AI Domain Experts: LLMs, Vision, MLOps & Governance | RapidBrains",
    "description": "Hire AI specialists for LLM apps, RAG, agents, computer vision, MLOps and AI governance. Assessed on shipped projects, EU AI Act aware, onboarded in 24 hours."
  }
};

export default function DiscoverBrowseAIDomainExpertsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.rapidbrains.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Discover\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Browse AI Domain Experts\",\"item\":\"https://www.rapidbrains.com/discover/ai-domain-experts\"}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How do you assess AI experts?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We review shipped projects with the candidate, covering data, model choice, evaluation and production results. Then they complete a hands-on task based on a realistic use case.\"}},{\"@type\":\"Question\",\"name\":\"Are your AI experts aware of the EU AI Act?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Specialists working with EU clients are briefed on risk classes, documentation and human oversight requirements, and governance experts can lead your readiness work.\"}},{\"@type\":\"Question\",\"name\":\"Can you help with a proof of concept and production?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Both. Some clients start with a 4 to 6 week proof of concept; others bring us in to harden an existing model with MLOps, monitoring and evaluation.\"}},{\"@type\":\"Question\",\"name\":\"What does a typical AI team look like?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A common setup is an AI engineer, a data engineer and an MLOps engineer, with a domain evaluator for labelling or RLHF. We can add a lead to run the team.\"}},{\"@type\":\"Question\",\"name\":\"What do AI experts cost?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Rates depend on where the expert is based, the role and seniority, typically from $25 to $108 an hour.\"}}]}"} />
      <div className="page">
        <SiteHeader current={[5]} />
        <BrowseBySection />
        <template />
        <main id="top">
          <AiSpecialistsForTheProblemYouSection />
          <PopularSection />
          <TalentSection />
          <IndexSection />
          <AnyAiSpecialismOnboardedIn24Section />
          <BrowseAnotherWaySection />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter2 />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/6f5db5de.js", "/js/18c77302.js", "/js/27223ab1.js", "/js/6ae4bd67.js", "/js/e975382b.js", "/js/c9271cb2.js"]} />
    </>
  );
}
