/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import CurrentYear from "@/components/common/current-year";
import { LegalLinks, SocialLinks } from "@/components/layout/footer-links";
import { asset, href } from "@/lib/paths";

type SiteFooter3Props = {
  brandHref?: string;
};

export default function SiteFooter3({ brandHref = href("/") }: SiteFooter3Props) {
  return (
    <footer id="contact">
      {" "}
      <div className="wrap">
        {" "}
        <div className="footer-grid">
          {" "}
          <div className="footer-brand">
            <a className="brand" href={brandHref}>
              <img src={asset("/assets/d7dfeebd.png")} alt="RapidBrains" style={{ display: "block", width: "157px", height: "40px", objectFit: "contain", objectPosition: "left center" }} decoding="async" />
            </a>
            <p>
              © <CurrentYear builtIn={new Date().getFullYear()} /> RapidBrains. Backed by HashRoot
            </p>
            <strong style={{ fontSize: "10px" }}>
              Stay in the loop
            </strong>
            <p>
              {"Subscribe to our newsletter to get our news & deals delivered to you."}
            </p>
            {" "}
            <form className="newsletter" id="newsletter">
              <input type="email" required placeholder="Enter your email" aria-label="Email address" />
              <button>
                Subscribe
              </button>
            </form>
            {" "}
            <SocialLinks />
          </div>
          {" "}
          <div className="footer-col">
            <h4>
              Learn More
            </h4>
            <a href={href("/about/")}>
              About Us
            </a>
            <a href={href("/#talent-search")}>
              Explore Talent
            </a>
            <a href={href("/process/talent-lifecycle/")}>
              Our Vetting
            </a>
            <a href={href("/#global-hiring")}>
              Global Hiring
            </a>
            <a href="#contact">
              Contact Us
            </a>
          </div>
          {" "}
          <div className="footer-col">
            <h4>
              Services
            </h4>
            <a href={href("/hire-on-demand/")}>
              Hire on Demand
            </a>
            <a href={href("/dedicated-teams/")}>
              Dedicated Teams
            </a>
            <a href={href("/hire-permanently/")}>
              Permanent hiring
            </a>
            <a href={href("/employ-globally/")}>
              Employer of Record
            </a>
          </div>
          {" "}
          <div className="footer-col">
            <h4>
              For Talents
            </h4>
            <a href={href("/jobs/")}>
              Open Jobs
            </a>
            <a href={href("/candidates/benefits/")}>
              Benefits
            </a>
            <a href={href("/candidates/how-it-works/")}>
              How It Works
            </a>
          </div>
          {" "}
          <div className="footer-col">
            <h4>
              Insights
            </h4>
            <a href={href("/insights/#case-studies")}>
              Case Studies
            </a>
            <a href={href("/insights/#blogs")}>
              Blogs
            </a>
            <a href={href("/insights/#whitepapers")}>
              Whitepapers
            </a>
            <a href={href("/guides/")}>
              Guides
            </a>
            <a href={href("/insights/#podcast")}>
              Podcast
            </a>
            <a href={href("/insights/#video-room")}>
              Videos
            </a>
            <a href={href("/insights/#newsletters")}>
              Newsletters
            </a>
            <a href={href("/knowledge-base/")}>
              KB
            </a>
            <a href={href("/insights/#faqs")}>
              FAQs
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <LegalLinks />
        {" "}
      </div>
      {" "}
    </footer>
  );
}
