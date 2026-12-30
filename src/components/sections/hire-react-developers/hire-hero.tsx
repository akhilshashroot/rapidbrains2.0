/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset, href } from "@/lib/paths";

export default function HireHeroSection() {
  return (
    <section className="rb-hg rb-hg-none rbh-hero" id="hire-hero">
      {" "}
      <div className="rbh-glow" />
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-hero-grid">
          {" "}
          <div>
            {" "}
            <nav className="rbh-crumb" aria-label="Breadcrumb">
              <a href={href("/")}>
                Home
              </a>
              <span>
                /
              </span>
              <a href={href("/discover/technology/")}>
                Hire
              </a>
              <span>
                /
              </span>
              <b>
                React.js developers
              </b>
            </nav>
            {" "}
            <h1 className="rbh-h1">
              Hire React.js Developers
              <br />
              <span>
                in 24 hours.
              </span>
            </h1>
            {" "}
            <p className="rbh-hero-copy">
              Hire vetted React.js developers, engineers and architects for teams across Europe, North America, LATAM, Australia, Asia-Pacific, the Middle East and beyond. Hire on contract, part-time, as a dedicated team or full-time through our built-in EOR. Developers work your hours, under locally compliant contracts.
            </p>
            {" "}
            <div className="rbh-hero-cta">
              <a className="rbh-btn" href="#callback">
                Book a Meeting
              </a>
            </div>
            {" "}
          </div>
          {" "}
          <div className="rbh-lens" id="lens">
            {" "}
            <img className="rbh-lens-bg" src={asset("/assets/1b05fd5d.jpg")} alt="" fetchPriority="high" decoding="async" />
            {" "}
            <div className="rbh-lens-card">
              {" "}
              <div className="rbh-lens-t">
                <span>
                  ✦
                </span>
                Search React.js talent with Lens IQ
              </div>
              {" "}
              <form className="rbh-lens-q" id="lensForm">
                <input id="lensQ" type="text" placeholder="Senior React.js + Next.js developer, CET hours, fintech" aria-label="Describe the React.js developer you need" autoComplete="off" />
                <button type="submit" aria-label="Search talent">
                  ↑
                </button>
              </form>
              {" "}
              <div className="rbh-lens-sug" id="lensSug">
                <span>
                  Try:
                </span>
                <button type="button" data-q="Senior React.js + Next.js developer, full CET overlap with Berlin">
                  Senior + Next.js, CET hours
                </button>
                <button type="button" data-q="Full-stack React.js + Node.js developer, US hours">
                  Full-stack, US hours
                </button>
                <button type="button" data-q="Lead React.js engineer for a fintech dashboard and design system">
                  Lead, dashboards
                </button>
              </div>
              {" "}
              <div className="rbh-lens-load">
                <i />
                <span>
                  Lens IQ is matching vetted React.js engineers…
                </span>
              </div>
              {" "}
              <div className="rbh-lens-res">
                {" "}
                <div className="rbh-lens-head">
                  <b>
                    Best matches for your brief
                  </b>
                  <a href="#" id="lensEdit">
                    Edit search
                  </a>
                </div>
                {" "}
                <div id="lensList" />
                {" "}
                <form className="rbh-lens-lead" id="lensLead" noValidate>
                  {" "}
                  <p>
                    Get the full shortlist with assessments, rates and availability.
                  </p>
                  {" "}
                  <div className="rbh-lens-f">
                    <input type="email" placeholder="Work email" aria-label="Work email" />
                    <button type="submit">
                      Send me profiles
                    </button>
                  </div>
                  {" "}
                  <p className="rbh-lens-ok">
                    Thanks. A recruiter will send your shortlist within 24 hours.
                  </p>
                  {" "}
                </form>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="rbh-statband">
        <div className="hero-stats">
          <div className="hero-stats-row">
            <div className="hero-stat">
              <strong>
                1.5
                <small>
                  k+
                </small>
              </strong>
              <span>
                Vetted React.js engineers
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                24
                <small>
                  hrs
                </small>
              </strong>
              <span>
                To your first matched profiles
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                85
                <small>
                  +
                </small>
              </strong>
              <span>
                Countries we hire and employ in
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                <span style={{ fontSize: "12px", fontWeight: "500", letterSpacing: "0", marginRight: "6px", whiteSpace: "nowrap" }}>
                  Starts From
                </span>
                $25
                <small>
                  /hr
                </small>
              </strong>
              <span>
                Rate by location, all-inclusive
              </span>
            </div>
          </div>
        </div>
      </div>
      {" "}
    </section>
  );
}
