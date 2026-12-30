/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function HireVettedContractDevelopersInAsSection() {
  return (
    <section className="rb-hg rb-hg-none hod-hero">
      {" "}
      <div className="wrap hod-hero-grid">
        {" "}
        <div className="hod-hero-copy">
          {" "}
          <nav className="hod-crumbs" aria-label="Breadcrumb">
            <a href={href("/")}>
              Home
            </a>
            <span>
              /
            </span>
            <a href="#">
              Solutions
            </a>
            <span>
              /
            </span>
            <b>
              Hire on Demand
            </b>
          </nav>
          {" "}
          <h1>
            {"Hire vetted contract developers "}
            <span>
              in as little as 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Access pre-vetted engineering talent across onshore, nearshore and offshore markets. Hire on flexible hourly, part-time or full-time contracts, with the freedom to scale your team as your roadmap evolves.
          </p>
          {" "}
          <div className="hod-actions">
            {" "}
            <a className="btn" href="#callback">
              Book a Meeting
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="hod-hero-visual">
          {" "}
          <div className="hod-hero-photo">
            <img src={"https://images.unsplash.com/photo-1591088520983-5afbf1efdde2?auto=format&fit=crop&w=1200&q=85"} alt="Engineering team collaborating around a laptop" fetchPriority="high" decoding="async" />
          </div>
          {" "}
          <aside className="hod-facts" aria-label="Key facts">
            {" "}
            <div className="hod-facts-head">
              <span>
                Key facts
              </span>
              <span className="hod-dot">
                Talent available now
              </span>
            </div>
            {" "}
            <dl>
              {" "}
              <div>
                <dt>
                  Indicative rates
                </dt>
                <dd>
                  <span style={{ fontSize: "12px", fontWeight: "500", letterSpacing: "0", marginRight: "6px", whiteSpace: "nowrap" }}>
                    Starts From
                  </span>
                  $25
                  <small>
                    /hour by location, all-inclusive
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Brief to onboarded
                </dt>
                <dd>
                  24
                  <small>
                    {" hours"}
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Vetted talent
                </dt>
                <dd>
                  500k+
                  <small>
                    {" in 85+ countries"}
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Hiring fee
                </dt>
                <dd>
                  Zero
                </dd>
              </div>
              {" "}
            </dl>
            {" "}
            <form className="hod-facts-prompt" role="search" aria-label="Search talent with Lens AI" data-rb-onsubmit={"event.preventDefault();try{window.rbGo('RapidBrains Lens AI.html')}catch(e){location.href='RapidBrains Lens AI.html'}"} style={{ marginTop: "16px" }}>
              {" "}
              <input type="text" placeholder="Ask Lens: senior Python developer, part-time, CET" aria-label="Describe the talent you need" autoComplete="off" style={{ flex: "1", minWidth: "0", border: "0", background: "transparent", font: "inherit", fontSize: "13px", color: "#111114", outline: "none", padding: "0" }} />
              {" "}
              <button type="submit" className="prompt-action" aria-label="Search talent" style={{ border: "0", cursor: "pointer", font: "inherit" }}>
                ↑
              </button>
              {" "}
            </form>
            {" "}
          </aside>
          {" "}
          <div className="hod-float hod-float--talent">
            <span className="talent-avatar avatar-blue">
              RS
            </span>
            <div>
              <b>
                Lead Frontend Engineer
              </b>
              <small>
                React · TypeScript · $25–32/hr
              </small>
            </div>
            <i>
              Available
            </i>
          </div>
          {" "}
          <div className="hod-float hod-float--match">
            <b>
              Onboarded
            </b>
            <small>
              24 hours after the brief
            </small>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
