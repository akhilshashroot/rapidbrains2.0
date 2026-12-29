import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function BuildYourStartupsEngineeringTeamOnboardedSection() {
  return (
    <section className="rb-hg hod-hero sf-hero">
      {" "}
      <div className="wrap sf-hero-grid">
        {" "}
        <div>
          {" "}
          <nav className="hod-crumbs" aria-label="Breadcrumb">
            <a href={href("/")}>
              Home
            </a>
            <span>
              /
            </span>
            <a href="#">
              Businesses
            </a>
            <span>
              /
            </span>
            <b>
              {"Startups & Founders"}
            </b>
          </nav>
          {" "}
          <h1>
            {"Build your engineering team. "}
            <span>
              Extend your runway.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Pick your stage, see the team you need, what it costs and how much runway it saves. From your first engineer to a dedicated product team, access vetted global talent that aligns with your growth stage, budget and product roadmap. Accelerate development, preserve capital and scale with one trusted talent partner.
          </p>
          {" "}
          <div className="hod-hero-ctas">
            <a className="btn" href="#planner">
              Explore Your Team Options
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <div className="bz-vis" aria-label="Seed / MVP team: $20,887 a month with RapidBrains versus $76,042 hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Seed / MVP team
            </span>
            <span className="bz-live" style={{ color: "#6b6b73" }}>
              Illustrative team configuration
            </span>
          </div>
          {" "}
          <div className="bz-roles" aria-label="Team roles">
            <span>
              Tech lead
            </span>
            <span>
              2× Full-stack
            </span>
            <span>
              QA
            </span>
            <span>
              Product designer
            </span>
          </div>
          {" "}
          <div className="bz-save">
            <strong>
              73%
            </strong>
            <span>
              estimated monthly saving
              <br />
              vs hiring the same team locally
            </span>
          </div>
          {" "}
          <div className="bz-bars">
            {" "}
            <div className="bz-bar">
              <div className="bz-bl">
                <span>
                  Hiring locally
                </span>
                <b>
                  $76,042/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "100%" } as CSSProperties} />
              </div>
            </div>
            {" "}
            <div className="bz-bar bz-bar--rb">
              <div className="bz-bl">
                <span>
                  With RapidBrains
                </span>
                <b>
                  $20,887/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "27%" } as CSSProperties} />
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <p className="bz-note" style={{ margin: "16px 0 0", fontSize: "11.5px", lineHeight: "1.5", color: "#8b8b93" }}>
            Estimated cost comparison: mid- to senior-level RapidBrains talent based in India, compared with US salaries plus 25% employer costs and a 20% recruitment fee.
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
