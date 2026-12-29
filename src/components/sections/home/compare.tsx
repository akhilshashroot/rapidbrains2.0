import { asset, href } from "@/lib/paths";

export default function CompareSection() {
  return (
    <section className="wrap trust" id="compare">
      {" "}
      <div className="trust-title">
        <div>
          <h2>
            One talent partner.
            <br />
            Multiple ways to scale.
          </h2>
          <p>
            Choose the engagement model that fits your goals, team and stage of growth.
          </p>
        </div>
        <p>
          From one specialist to a fully managed global team.
        </p>
      </div>
      {" "}
      <div className="counter">
        <strong id="counter">
          82%
        </strong>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0", flex: "1 1 280px" }}>
          <span>
            placement success
          </span>
          <p style={{ margin: "0", fontSize: "clamp(13px,.9vw,18px)", lineHeight: "1.5", color: "#929298" }}>
            Our flexible hiring models help companies across industries to scale globally with onshore, nearshore and offshore tech talent.
          </p>
        </div>
      </div>
      {" "}
      <template />
      {" "}
      <div className="mosaic" data-ratio="0" data-src={asset("/assets/d07d0121.jpg")} role="group" aria-label="Hiring models">
        {" "}
        <a className="tile" href={href("/hire-on-demand/")}>
          <div className="glass">
            <h3>
              {"Hire on Demand "}
              <i>
                ↗
              </i>
            </h3>
            <div className="more">
              <p>
                Hire vetted contract tech talent and offshore developers without the long-term commitment.
              </p>
            </div>
          </div>
        </a>
        {" "}
        <a className="tile" href={href("/dedicated-teams/")}>
          <div className="glass">
            <h3>
              {"Dedicated Teams "}
              <i>
                ↗
              </i>
            </h3>
            <div className="more">
              <p>
                Hire an entire dedicated team of developers for your long term projects.
              </p>
            </div>
          </div>
        </a>
        {" "}
        <a className="tile" href="#">
          <div className="glass">
            <h3>
              {"Permanent Hire "}
              <i>
                ↗
              </i>
            </h3>
            <div className="more">
              <p>
                Hire full-time expert talent without the compliance complexity.
              </p>
            </div>
          </div>
        </a>
        {" "}
        <a className="tile" href="#">
          <div className="glass">
            <h3>
              {"Employer Of Records "}
              <i>
                ↗
              </i>
            </h3>
            <div className="more">
              <p>
                Hire global talent. We handle payroll, benefits, and local compliance.
              </p>
            </div>
          </div>
        </a>
        {" "}
        <a className="tile" href="#">
          <div className="glass">
            <h3>
              {"Domain Experts for AI "}
              <i>
                ↗
              </i>
            </h3>
            <div className="more">
              <p>
                Build AI-powered solutions with experienced AI engineers and specialists.
              </p>
            </div>
          </div>
        </a>
        {" "}
        <a className="info-card engage-cta" href="#callback">
          <div>
            <span className="engage-cta-kicker">
              NOT SURE WHERE TO START?
            </span>
            <h3>
              Find the model that fits your team.
            </h3>
            <span className="btn">
              Talk to our team
            </span>
          </div>
        </a>
        {" "}
      </div>
      {" "}
      <template />
      {" "}
    </section>
  );
}
