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
import type { Metadata } from "next";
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
      <div className="page">
        <SiteHeader brandHref="#top" />
        <main id="top">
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
