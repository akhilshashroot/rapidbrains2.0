/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import ContactPopup from "@/components/layout/contact-popup";
import LanguageMenu from "@/components/layout/language-menu";
import { asset, href } from "@/lib/paths";

function cx(current: number[], index: number, base: string) {
  return current.includes(index) ? `${base} is-current`.trim() : base || undefined;
}

type SiteHeaderProps = {
  current?: number[];
  brandHref?: string;
};

export default function SiteHeader({ current = [], brandHref = href("/") }: SiteHeaderProps) {
  return (
    <>
      <header>
        {" "}
        <a className="brand" href={brandHref}>
          <img src={asset("/assets/d7dfeebd.png")} alt="RapidBrains" style={{ display: "block", width: "122px", height: "40px", objectFit: "contain", objectPosition: "left center" }} decoding="async" />
        </a>
        {" "}
        <button className="menu-toggle" aria-label="Open menu" id="menuToggle">
          ☰
        </button>
        {" "}
        <nav className="nav mm" id="nav" aria-label="Main">
          {" "}
          <div className="mm-item">
            <button className="mm-trigger" type="button" aria-expanded="false" aria-controls="mm-0">
              Discover
              <span className="mm-caret" aria-hidden="true" />
            </button>
            <div className="mm-panel mm-panel--simple mm-panel--grid" id="mm-0">
              <div className="mm-col">
                <a href={href("/discover/technology/")} className={cx(current, 1, "")}>
                  <b>
                    Browse by Technology
                  </b>
                  <small>
                    Find specialists across languages, frameworks and cloud.
                  </small>
                </a>
                <a href={href("/discover/roles/")} className={cx(current, 2, "")}>
                  <b>
                    Browse by Role
                  </b>
                  <small>
                    From developers and architects to QA and DevOps.
                  </small>
                </a>
                <a href={href("/discover/expertise/")} className={cx(current, 3, "")}>
                  <b>
                    Browse by Expertise
                  </b>
                  <small>
                    Match on domain knowledge and proven project depth.
                  </small>
                </a>
                <a href={href("/discover/industries/")} className={cx(current, 4, "")}>
                  <b>
                    Browse by Industry
                  </b>
                  <small>
                    Talent experienced in your sector and its standards.
                  </small>
                </a>
                <a href={href("/discover/ai-domain-experts/")} className={cx(current, 5, "")}>
                  <b>
                    Browse AI Domain Experts
                  </b>
                  <small>
                    {"Vetted doctors, lawyers & specialists for RLHF, red-teaming, and model evaluation."}
                  </small>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="mm-item">
            <button className="mm-trigger" type="button" aria-expanded="false" aria-controls="mm-1">
              Services
              <span className="mm-caret" aria-hidden="true" />
            </button>
            <div className="mm-panel mm-panel--wide" id="mm-1">
              <div className="mm-col mm-grid2">
                <a href={href("/hire-on-demand/")} className={cx(current, 6, "")}>
                  <b>
                    Hire on Demand
                  </b>
                  <small>
                    Contract developers and technology professionals for flexible hiring.
                  </small>
                </a>
                <a href={href("/employ-globally/")} className={cx(current, 7, "")}>
                  <b>
                    Employer of Record
                  </b>
                  <small>
                    EOR, global payroll and contractor management.
                  </small>
                </a>
                <a href={href("/hire-permanently/")} className={cx(current, 8, "")}>
                  <b>
                    Hire Permanently
                  </b>
                  <small>
                    Permanent recruitment for specialist and leadership positions.
                  </small>
                </a>
                <a href={href("/dedicated-teams/")} className={cx(current, 9, "")}>
                  <b>
                    Dedicated Teams
                  </b>
                  <small>
                    Dedicated engineering teams for long-term projects and scaling.
                  </small>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="mm-item">
            <button className="mm-trigger" type="button" aria-expanded="false" aria-controls="mm-3" data-rb-onclick={"if(window.innerWidth>760)window.rbGo('RapidBrains Process Talent Lifecycle v9.html')"}>
              Process
              <span className="mm-caret" aria-hidden="true" />
            </button>
            <div className="mm-panel mm-panel--simple" id="mm-3">
              <div className="mm-col">
                <a href={href("/process/talent-lifecycle/#discover")} className={cx(current, 10, "")}>
                  <b>
                    Discover
                  </b>
                  <small>
                    Vetted talent matched to your role, stack and timeline.
                  </small>
                </a>
                <a href={href("/process/talent-lifecycle/#deploy")} className={cx(current, 11, "")}>
                  <b>
                    Deploy
                  </b>
                  <small>
                    Contracts, onboarding and day-one setup, handled.
                  </small>
                </a>
                <a href={href("/process/talent-lifecycle/#manage")} className={cx(current, 12, "")}>
                  <b>
                    Manage
                  </b>
                  <small>
                    Payroll, compliance and ongoing performance support.
                  </small>
                </a>
                <a href={href("/process/talent-lifecycle/#transition")} className={cx(current, 13, "")}>
                  <b>
                    Transition
                  </b>
                  <small>
                    Scale up, convert to permanent or offboard smoothly.
                  </small>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="mm-plain-item" style={{ display: "flex", alignItems: "center" }}>
            <a className="mm-plain" href={href("/pricing/")} style={{ display: "inline-flex", alignItems: "center", font: "inherit", fontWeight: "550", color: "inherit", padding: "10px 0", textDecoration: "none", whiteSpace: "nowrap" }}>
              Pricing
            </a>
          </div>
          {" "}
          <div className="mm-item">
            <button className="mm-trigger" type="button" aria-expanded="false" aria-controls="mm-4">
              Businesses
              <span className="mm-caret" aria-hidden="true" />
            </button>
            <div className="mm-panel mm-panel--two" id="mm-4">
              <div className="mm-col">
                <span className="mm-label">
                  By Type
                </span>
                <a href={href("/solutions/startups-and-founders/")} className={cx(current, 15, "")}>
                  <b>
                    {"Startups & Founders"}
                  </b>
                  <small>
                    Ship your roadmap with flexible senior talent.
                  </small>
                </a>
                <a href={href("/solutions/investors/")} className={cx(current, 16, "")}>
                  <b>
                    Investors
                  </b>
                  <small>
                    Technical diligence and talent for portfolio companies.
                  </small>
                </a>
                <a href={href("/solutions/scale-ups/")} className={cx(current, 17, "")}>
                  <b>
                    Scale-ups
                  </b>
                  <small>
                    Grow engineering teams quickly and predictably.
                  </small>
                </a>
                <a href={href("/solutions/technology-companies/")} className={cx(current, 18, "")}>
                  <b>
                    Technology Companies
                  </b>
                  <small>
                    Add specialist capacity without slowing delivery.
                  </small>
                </a>
                <a href={href("/solutions/enterprise-organizations/")} className={cx(current, 19, "")}>
                  <b>
                    Enterprise Organizations
                  </b>
                  <small>
                    Compliant global hiring at enterprise scale.
                  </small>
                </a>
              </div>
              <div className="mm-col">
                <span className="mm-label">
                  By Industry
                </span>
                <a href={href("/industries/technology-and-saas/")} className={cx(current, 20, "")}>
                  <b>
                    {"Technology & SaaS"}
                  </b>
                  <small>
                    Product engineers for platforms and SaaS.
                  </small>
                </a>
                <a href={href("/industries/fintech/")} className={cx(current, 21, "")}>
                  <b>
                    {"Fintech & Financial Services"}
                  </b>
                  <small>
                    Engineers for payments, banking and regulated finance.
                  </small>
                </a>
                <a href={href("/industries/healthcare/")} className={cx(current, 22, "")}>
                  <b>
                    {"Healthcare & Life Sciences"}
                  </b>
                  <small>
                    Engineers familiar with regulated health data.
                  </small>
                </a>
                <a href={href("/industries/automotive/")} className={cx(current, 23, "")}>
                  <b>
                    {"Automotive & Mobility"}
                  </b>
                  <small>
                    Embedded, connected and mobility engineering.
                  </small>
                </a>
                <a href={href("/industries/manufacturing/")} className={cx(current, 24, "")}>
                  <b>
                    {"Manufacturing & Industrial"}
                  </b>
                  <small>
                    Software and automation talent for production.
                  </small>
                </a>
              </div>
              <div className="mm-col">
                <span className="mm-label" aria-hidden="true" style={{ visibility: "hidden" }}>
                  By Industry
                </span>
                <a href={href("/industries/ecommerce/")} className={cx(current, 25, "")}>
                  <b>
                    {"E-commerce & Retail"}
                  </b>
                  <small>
                    Commerce platform, data and growth engineers.
                  </small>
                </a>
                <a href={href("/industries/logistics/")} className={cx(current, 26, "")}>
                  <b>
                    {"Logistics & Supply Chain"}
                  </b>
                  <small>
                    Talent for tracking, routing and fulfilment systems.
                  </small>
                </a>
                <a href={href("/industries/energy/")} className={cx(current, 27, "")}>
                  <b>
                    {"Energy & Utilities"}
                  </b>
                  <small>
                    Engineers for grid, metering and energy platforms.
                  </small>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="mm-item">
            <button className="mm-trigger" type="button" aria-expanded="false" aria-controls="mm-5" data-rb-onclick={"if(window.innerWidth>760)window.rbGo('RapidBrains Insights.html')"}>
              Insights
              <span className="mm-caret" aria-hidden="true" />
            </button>
            <div className="mm-panel mm-panel--two" id="mm-5">
              <div className="mm-col">
                <span className="mm-label">
                  Learn
                </span>
                <a href={href("/insights/#case-studies")} className={cx(current, 28, "")}>
                  <b>
                    Case Studies
                  </b>
                  <small>
                    How teams scaled with RapidBrains.
                  </small>
                </a>
                <a href={href("/insights/#blogs")} className={cx(current, 29, "")}>
                  <b>
                    Blogs
                  </b>
                  <small>
                    Practical insights on remote hiring.
                  </small>
                </a>
                <a href={href("/insights/#whitepapers")} className={cx(current, 30, "")}>
                  <b>
                    Whitepapers
                  </b>
                  <small>
                    In-depth research on global talent.
                  </small>
                </a>
                <a href={href("/insights/#guides")} className={cx(current, 31, "")}>
                  <b>
                    Guides
                  </b>
                  <small>
                    Step-by-step help for hiring abroad.
                  </small>
                </a>
              </div>
              <div className="mm-col">
                <span className="mm-label">
                  {"Watch, listen & ask"}
                </span>
                <a href={href("/insights/#podcast")} className={cx(current, 32, "")}>
                  <b>
                    Podcast
                  </b>
                  <small>
                    Conversations with engineering leaders.
                  </small>
                </a>
                <a href={href("/insights/#video-room")} className={cx(current, 33, "")}>
                  <b>
                    Videos
                  </b>
                  <small>
                    Short explainers and walkthroughs.
                  </small>
                </a>
                <a href={href("/insights/#newsletters")} className={cx(current, 34, "")}>
                  <b>
                    Newsletters
                  </b>
                  <small>
                    Monthly updates from our team.
                  </small>
                </a>
                <a href={href("/insights/#kb")} className={cx(current, 35, "")}>
                  <b>
                    KB
                  </b>
                  <small>
                    Answers to common platform questions.
                  </small>
                </a>
                <a href={href("/insights/#faqs")} className={cx(current, 36, "")}>
                  <b>
                    FAQs
                  </b>
                  <small>
                    Quick answers about how we work.
                  </small>
                </a>
              </div>
            </div>
          </div>
          {" "}
          <LanguageMenu />
          {" "}
          <a className="nav-cta" href="#contact">
            Find Talent
          </a>
          {" "}
        </nav>
        <template />
        <template />
        {" "}
      </header>
      <ContactPopup />
    </>
  );
}
