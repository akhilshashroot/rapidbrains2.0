/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset, href } from "@/lib/paths";

export default function PricingHeroSection() {
  return (
    <section className="rb-hg rb-hg-none rbh-hero pr-hero" id="pricing-hero">
      {" "}
      <div className="rbh-glow" />
      {" "}
      <div className="rbh-wrap">
        {" "}
        <nav className="rbh-crumb" aria-label="Breadcrumb">
          <a href={href("/")}>
            Home
          </a>
          <span>
            /
          </span>
          <b>
            Pricing
          </b>
        </nav>
        {" "}
        <div className="pr-hero-grid">
          <div className="pr-hero-in">
            {" "}
            <h1 className="rbh-h1">
              Simple pricing for
              <br />
              <span>
                every way you hire.
              </span>
            </h1>
            {" "}
            <p className="rbh-hero-copy">
              Four ways to work with RapidBrains, each with one clear price. No upfront fees and no hidden costs.
            </p>
            {" "}
          </div>
          <figure className="pr-hero-img">
            <img src={asset("/assets/d434722d.jpg")} alt="Team meeting around a conference table" fetchPriority="high" decoding="async" />
          </figure>
        </div>
        {" "}
      </div>
      {" "}
      <div className="rbh-statband">
        <div className="hero-stats">
          <div className="hero-stats-row">
            <div className="hero-stat">
              <strong>
                <span style={{ fontSize: "inherit", letterSpacing: "inherit", fontWeight: "inherit", margin: "0" }} data-usd="0">
                  $0
                </span>
                <small />
              </strong>
              <span>
                Upfront or setup fees
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                <span style={{ fontSize: "12px", fontWeight: "500", letterSpacing: "0", marginRight: "6px", whiteSpace: "nowrap" }}>
                  Starts From
                </span>
                <span style={{ fontSize: "inherit", letterSpacing: "inherit", fontWeight: "inherit", margin: "0" }} data-cmin="">
                  $25
                </span>
                <small>
                  /hr
                </small>
              </strong>
              <span>
                Contract talent, by location
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                <mark className="ph" title="Sample data, confirm before launch">
                  <span style={{ fontSize: "inherit", letterSpacing: "inherit", fontWeight: "inherit", margin: "0" }} data-usd="199">
                    $199
                  </span>
                </mark>
                <small>
                  /mo
                </small>
              </strong>
              <span>
                EOR per employee from
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                1
                <small>
                  {" invoice"}
                </small>
              </strong>
              <span>
                in EUR, USD or GBP
              </span>
            </div>
          </div>
        </div>
      </div>
      {" "}
    </section>
  );
}
