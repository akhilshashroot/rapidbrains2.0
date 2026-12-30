import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/guides.css";
import "@/styles/site/knowledge-base.css";
import TopicBrowser from "@/components/sections/knowledge-base/topic-browser";
import { pageMetadata } from "@/lib/page-metadata";
import { href } from "@/lib/paths";

export const metadata = pageMetadata({
  title: "Knowledge Base: Help for Companies and Talent | RapidBrains",
  description:
    "Help articles for companies and talent working with RapidBrains: getting started, hiring and interviews, timesheets, billing and invoices, contracts, EOR and Lens AI.",
  path: "/knowledge-base/",
});

const TRAIL = [{ name: "Home", path: "/" }, { name: "Insights", path: "/insights/" }, { name: "Knowledge base" }];

export default function KnowledgeBasePage() {
  return (
    <GuidePageFrame trail={TRAIL} current={[35]}>
      <section className="rb-hg gh-hero">
        <div className="wrap">
          <Breadcrumbs trail={TRAIL} />
          <h1>Knowledge Base</h1>
          <p className="gh-lede">
            Step-by-step help for companies and talent working with RapidBrains: accounts, hiring, timesheets, billing,
            contracts and EOR.
          </p>
        </div>
      </section>
      <TopicBrowser />
      <section className="gh-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="gh-h">
            <div>
              <h2>Still need help?</h2>
            </div>
          </div>
          <div className="kb-help">
            <a href={href("/insights/#faqs")}>
              Read the FAQs
              <small>Short answers about how RapidBrains works, pricing and hiring models.</small>
            </a>
            <a href={href("/guides/")}>
              Browse the guides
              <small>In-depth guides on hiring, hiring models, EOR and remote teams.</small>
            </a>
            <a href={href("/contact/")}>
              Contact support
              <small>Write to us and the right team will reply.</small>
            </a>
          </div>
        </div>
      </section>
    </GuidePageFrame>
  );
}
