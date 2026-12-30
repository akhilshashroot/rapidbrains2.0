import "@/styles/site/shared-f076ce76.css";
import "@/styles/site/shared-6059be41.css";
import "@/styles/site/shared-b479e646.css";
import "@/styles/site/process-talent-lifecycle-38e22263.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/shared-1c87a20c.css";
import "@/styles/site/process-talent-lifecycle-1f6725c6.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/process-talent-lifecycle-c8a6cbb0.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/shared-5164630d.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-39d6111e.css";
import "@/styles/site/process-talent-lifecycle-f63270a8.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import type { Metadata } from "next";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import ProcessHeroSection from "@/components/sections/process-talent-lifecycle/process-hero";
import OnThisPageSection from "@/components/sections/process-talent-lifecycle/on-this-page";
import PathsSection from "@/components/sections/process-talent-lifecycle/paths";
import LifecycleSection from "@/components/sections/process-talent-lifecycle/lifecycle";
import RouteSection from "@/components/sections/process-talent-lifecycle/route";
import MatchingSection from "@/components/sections/process-talent-lifecycle/matching";
import OwnershipSection from "@/components/sections/process-talent-lifecycle/ownership";
import AfterSection from "@/components/sections/process-talent-lifecycle/after";
import FaqSection from "@/components/sections/process-talent-lifecycle/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";
import ContactmodalSection from "@/components/common/contactmodal";

export const metadata: Metadata = {
  "title": {
    "absolute": "Talent Lifecycle: Discover, Deploy, Manage, Transition | RapidBrains"
  },
  "description": "One partner for the full talent lifecycle: discover and vet talent, onboard within 24 hours, run payroll and compliance through our built-in EOR, and handle renewals, replacements and exits.",
  "alternates": {
    "canonical": "/process/talent-lifecycle/"
  },
  "openGraph": {
    "title": "Talent Lifecycle: Discover, Deploy, Manage, Transition | RapidBrains",
    "description": "One partner for the full talent lifecycle: discover and vet talent, onboard within 24 hours, run payroll and compliance through our built-in EOR, and handle renewals, replacements and exits.",
    "type": "website",
    "url": "/process/talent-lifecycle/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Talent Lifecycle: Discover, Deploy, Manage, Transition | RapidBrains",
    "description": "One partner for the full talent lifecycle: discover and vet talent, onboard within 24 hours, run payroll and compliance through our built-in EOR, and handle renewals, replacements and exits."
  }
};

export default function ProcessTalentLifecyclePage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"[{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.rapidbrains.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Process\", \"item\": \"https://www.rapidbrains.com/process\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Talent lifecycle\", \"item\": \"https://www.rapidbrains.com/process/talent-lifecycle\"}]}, {\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Can I use only one stage?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Use one stage, such as Discover for hiring or Manage for payroll, or all four. Most teams start with Discover and Deploy and add the rest as they grow.\"}}, {\"@type\": \"Question\", \"name\": \"What if the hire doesn't work out?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We find a replacement free of charge, with a 5-day handover overlap so work doesn't stop.\"}}, {\"@type\": \"Question\", \"name\": \"Who employs the talent?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"For contract and EOR engagements, RapidBrains is the employer of record and handles contracts, payroll, taxes and benefits, while you direct the day-to-day work and we help you manage your hire. Permanent hires join your own payroll.\"}}, {\"@type\": \"Question\", \"name\": \"Can I convert a contractor to a permanent hire?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. After 6 months you can move a contractor to your payroll or keep them employed through our EOR.\"}}, {\"@type\": \"Question\", \"name\": \"How is my code and data protected?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Every engagement includes an NDA and IP assignment, GDPR-ready data processing terms, and full access removal on the last day.\"}}, {\"@type\": \"Question\", \"name\": \"Which countries do you cover?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We source talent worldwide and employ them through our EOR, with payroll and local compliance handled. Ask us about a specific country and we will confirm.\"}}]}]"} />
      <SiteHeader current={[10, 11, 12, 13]} />
      <main id="top" className="rbh">
        <ProcessHeroSection />
        <OnThisPageSection />
        <PathsSection />
        <LifecycleSection />
        <RouteSection />
        <MatchingSection />
        <OwnershipSection />
        <AfterSection />
        <FaqSection />
      </main>
      <CallbackSection />
      <SiteFooter />
      <ContactmodalSection />
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/109bcd0f.js", "/js/9ae0504a.js", "/js/0f0050b4.js", "/js/908b37af.js", "/js/dc10276e.js", "/js/8759a37f.js", "/js/c9271cb2.js"]} />
    </>
  );
}
