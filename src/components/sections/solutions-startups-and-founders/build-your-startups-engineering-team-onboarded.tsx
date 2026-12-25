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
            {"Build your startup’s engineering team, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Pick your stage, see the team you need, what it costs and how much runway it saves. Then grow with one partner, from your first engineer to a full team, permanent hires and global employment.
          </p>
          {" "}
          <div className="hod-hero-ctas">
            <a className="btn" href="#callback">
              Book a Call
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
            <span className="bz-live">
              <i />
              Ready in 24 h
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
              lower monthly cost
              <br />
              than hiring locally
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
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
