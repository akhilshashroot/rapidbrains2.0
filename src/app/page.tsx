import "@/styles/site/home-24212b48.css";
import "@/styles/site/shared-6059be41.css";
import "@/styles/site/home-b5997844.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/home-2685c8af.css";
import "@/styles/site/shared-d3b962fe.css";
import "@/styles/site/home-01da6d3e.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import "@/styles/site/testimonials-more.css";
import "@/styles/site/home-insights.css";
import type { Metadata } from "next";
import InsightsBlogData from "@/components/blog/insights-blog-data";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import FindTheRightTalentFasterSection from "@/components/sections/home/find-the-right-talent-faster";
import ClientTrustSection from "@/components/sections/home/client-trust";
import PricingSection from "@/components/sections/home/pricing";
import TestimonialSection from "@/components/sections/home/testimonial";
import ScreeningSection from "@/components/sections/home/screening";
import CompareSection from "@/components/sections/home/compare";
import ProofSection from "@/components/sections/home/proof";
import FullProcessSection from "@/components/sections/home/full-process";
import ComparisonSection from "@/components/sections/home/comparison";
import SecuritySection from "@/components/sections/home/security";
import AwardsSection from "@/components/sections/home/awards";
import InsightsSection from "@/components/sections/home/insights";
import TestimonialsSection from "@/components/sections/home/testimonials";
import FaqSection from "@/components/sections/home/faq";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";
import ContactmodalSection from "@/components/common/contactmodal";

export const metadata: Metadata = {
  "title": {
    "absolute": "RapidBrains — Talent, without the wait"
  },
  "description": "Meet RapidBrains, your global engineering talent partner. Source, vet, hire and manage exceptional developers with confidence.",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    "title": "RapidBrains — Talent, without the wait",
    "description": "Meet RapidBrains, your global engineering talent partner. Source, vet, hire and manage exceptional developers with confidence.",
    "type": "website",
    "url": "/",
    "siteName": "RapidBrains",
    "locale": "en_US"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "RapidBrains — Talent, without the wait",
    "description": "Meet RapidBrains, your global engineering talent partner. Source, vet, hire and manage exceptional developers with confidence."
  }
};

export default function HomePage() {
  return (
    <>
      <SiteFonts faces={[{"family":"Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={"{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is RapidBrains?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"RapidBrains is a global tech talent platform with built-in Employer of Record. We help companies hire remote tech talent, from contract developers and dedicated development teams to permanent hires, and we handle contracts, payroll and compliance through our built-in EOR.\"}}, {\"@type\": \"Question\", \"name\": \"How is RapidBrains different from a recruitment agency or freelance platform?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Agencies send CVs and freelance platforms leave vetting to you. We pre-screen every professional through a 5-step vetting process, match them to your brief with Lens AI, have a recruiter check every match, and stay with you after the hire for payroll, compliance and replacements.\"}}, {\"@type\": \"Question\", \"name\": \"Does your talent communicate well and work in my time zone?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Written and verbal communication is assessed during vetting, and we match on working hours, so your talent can work your hours, overlap with CET or US time zones, or follow a shifted schedule.\"}}, {\"@type\": \"Question\", \"name\": \"How do you protect our code, data and IP?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Every engagement includes an NDA and IP assignment to you, signed before day one. Contracts are GDPR-compliant, and access to your systems is granted at onboarding and removed at offboarding.\"}}, {\"@type\": \"Question\", \"name\": \"Which hiring models can I choose from?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Four. Hire on Demand for contract developers by the hour, part-time or full-time. Dedicated Teams for a full development team. Hire Permanently for direct hires on your payroll. Employer of Record to employ someone you’ve already chosen. You can combine models and switch as plans change.\"}}, {\"@type\": \"Question\", \"name\": \"Can I hire talent in other countries without a local entity?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Our employer of record employs your hire in their country and runs contracts, payroll, taxes and benefits, so you can hire employees abroad without setting up an entity. Ask us about the country you need.\"}}, {\"@type\": \"Question\", \"name\": \"Can I choose onshore, nearshore or offshore talent?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Tell us where you want talent based, or the time-zone overlap you need. We source onshore, nearshore and offshore tech talent, and rates vary by location. See developer rates by location.\"}}, {\"@type\": \"Question\", \"name\": \"What happens after someone joins my team?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We manage the full talent lifecycle: onboarding, timesheets, payroll, performance check-ins, contract renewals and offboarding. If a contractor isn’t the right fit, we find a free replacement with a 5-day handover overlap.\"}}, {\"@type\": \"Question\", \"name\": \"How do you vet tech talent?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Every candidate goes through a 5-step vetting process: profile and experience review, communication check, technical assessment, structured technical interview and credential verification. Only those who pass every step join our global talent pool.\"}}, {\"@type\": \"Question\", \"name\": \"How quickly can I see a shortlist?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Matched profiles are typically shared within 24 hours of finalising your requirement. Contract talent can be onboarded in as little as 24 hours, depending on availability, interview scheduling and approvals on your side.\"}}, {\"@type\": \"Question\", \"name\": \"Which technologies and roles do you cover?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Frontend, backend, full-stack, mobile, DevOps, cloud, data, AI and machine learning, QA, cybersecurity and UI/UX design, across 40+ technologies including React.js, Python, Java, Node.js and .NET. Browse by technology or by role.\"}}, {\"@type\": \"Question\", \"name\": \"Who makes the final hiring decision?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do. Lens AI ranks profiles and our recruiters check every match, but you interview the candidates and choose who joins your team.\"}}, {\"@type\": \"Question\", \"name\": \"How much does it cost to hire remote tech talent?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It depends on the model and location: contract talent from $25/hour, dedicated teams from $3,999 per tech per month, permanent hiring for a one-time 9% fee, and Employer of Record from $199 per employee per month, plus employment costs. See tech talent pricing.\"}}, {\"@type\": \"Question\", \"name\": \"Are there any upfront or hidden fees?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. There are no setup fees, and profiles and interviews are free. Contract rates are all-inclusive, and you pay only once your hire starts.\"}}, {\"@type\": \"Question\", \"name\": \"How much can I save compared with a local hire?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Savings depend on location, seniority and team mix. Companies save up to 70% compared with hiring locally when they choose offshore or nearshore talent. Use the cost estimator on this page to compare.\"}}, {\"@type\": \"Question\", \"name\": \"Is there a minimum commitment or lock-in?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"There’s no lock-in on contract talent. Hire hourly, part-time or full-time, and extend, pause or end as plans change. Dedicated teams start at three members, and permanent hires come with a 90-day replacement window.\"}}]}"} />
      <div className="page">
        <SiteHeader brandHref="#top" />
        <main id="top">
          <InsightsBlogData />
          <FindTheRightTalentFasterSection />
          <ClientTrustSection />
          <PricingSection />
          <TestimonialSection />
          <ScreeningSection />
          <CompareSection />
          <ProofSection />
          <FullProcessSection />
          <template />
          <ComparisonSection />
          <SecuritySection />
          <template />
          <AwardsSection />
          <InsightsSection />
          <template />
          <TestimonialsSection />
          <template />
          <FaqSection />
        </main>
        <CallbackSection />
        <SiteFooter brandHref="#top" />
      </div>
      <ContactmodalSection />
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/d42a89ec.js", "/js/109bcd0f.js", "/js/0f0050b4.js", "/js/40b509d7.js", "/js/521b428b.js", "/js/f2edea09.js", "/js/a07cc84d.js", "/js/0a83e247.js", "/js/585cb57c.js", "/js/46e5e0cc.js", "/js/c9271cb2.js"]} />
    </>
  );
}
