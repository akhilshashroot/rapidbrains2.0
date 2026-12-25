import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-5b5060ee.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/about-c0c6ddd0.css";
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
import GreatTeamsWithoutBordersSection from "@/components/sections/about/great-teams-without-borders";
import AbMissionSection from "@/components/sections/about/ab-mission";
import MakeGreatTeamsAffordableForEverySection from "@/components/sections/about/make-great-teams-affordable-for-every";
import OnePartnerForTheWholeTalentSection from "@/components/sections/about/one-partner-for-the-whole-talent";
import AbvsSection from "@/components/sections/about/abvs";
import OurCultureAndValuesSection from "@/components/sections/about/our-culture-and-values";
import ThePeopleBehindRapidbrainsSection from "@/components/sections/about/the-people-behind-rapidbrains";
import TheStrengthOfAGlobalItSection from "@/components/sections/about/the-strength-of-a-global-it";
import AwardsAbSection from "@/components/sections/about/awards-ab";
import LocalSupportGlobalReachSection from "@/components/sections/about/local-support-global-reach";
import FaqSection from "@/components/sections/about/faq";
import BuildYourTeamWithUsSection from "@/components/sections/about/build-your-team-with-us";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  "title": {
    "absolute": "About RapidBrains: Global Talent Partner with Built-in EOR | Backed by HashRoot"
  },
  "description": "RapidBrains is a global talent partner with built-in Employer of Record, backed by HashRoot (15+ years, 1.5k+ customers in 80+ countries). Our mission, vision, story, team, awards and offices.",
  "alternates": {
    "canonical": "/about/"
  },
  "openGraph": {
    "title": "About RapidBrains: Global Talent Partner with Built-in EOR | Backed by HashRoot",
    "description": "RapidBrains is a global talent partner with built-in Employer of Record, backed by HashRoot (15+ years, 1.5k+ customers in 80+ countries). Our mission, vision, story, team, awards and offices.",
    "type": "website",
    "url": "/about/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "About RapidBrains: Global Talent Partner with Built-in EOR | Backed by HashRoot",
    "description": "RapidBrains is a global talent partner with built-in Employer of Record, backed by HashRoot (15+ years, 1.5k+ customers in 80+ countries). Our mission, vision, story, team, awards and offices."
  }
};

export default function AboutUsPage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Company\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"About Us\"}]}"} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Who is RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"RapidBrains is a global talent partner with built-in Employer of Record. We help companies find, hire, employ and manage vetted technology talent in 85+ countries.\"}}, {\"@type\": \"Question\", \"name\": \"How is RapidBrains related to HashRoot?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"RapidBrains is a HashRoot brand. HashRoot has delivered IT services since 2008 to 1,500+ customers in 80+ countries.\"}}, {\"@type\": \"Question\", \"name\": \"Where is RapidBrains based?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Our registered office is in Lewes, Delaware, USA. We support clients from the US, the UK and India, and work with talent in 80+ countries.\"}}, {\"@type\": \"Question\", \"name\": \"What is RapidBrains\\u2019 mission?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"To help companies lower hiring and employment costs by building teams with remote talent worldwide, and to create opportunity for everyone by connecting the right talent with the right organisations.\"}}, {\"@type\": \"Question\", \"name\": \"How is RapidBrains different from traditional hiring?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You get pre-screened profiles within 24 hours, no notice periods, background checks, a replacement if a hire does not work out, and HR, payroll and tax compliance handled for you.\"}}, {\"@type\": \"Question\", \"name\": \"Is RapidBrains an EOR provider?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"EOR is built in, but it is one part of what we do. We are a talent partner: we find and vet people, then employ them compliantly when needed.\"}}]}"} />
      <div className="page">
        <SiteHeader />
        <main id="top">
          <GreatTeamsWithoutBordersSection />
          <AbMissionSection />
          <MakeGreatTeamsAffordableForEverySection />
          <OnePartnerForTheWholeTalentSection />
          <AbvsSection />
          <OurCultureAndValuesSection />
          <ThePeopleBehindRapidbrainsSection />
          <TheStrengthOfAGlobalItSection />
          <AwardsAbSection />
          <LocalSupportGlobalReachSection />
          <FaqSection />
          <BuildYourTeamWithUsSection />
        </main>
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/7f94852d.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
