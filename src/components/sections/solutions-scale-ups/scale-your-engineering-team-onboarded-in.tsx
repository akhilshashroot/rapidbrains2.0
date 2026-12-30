import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function ScaleYourEngineeringTeamOnboardedInSection() {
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
              Scale-ups
            </b>
          </nav>
          {" "}
          <h1>
            {"Scale your engineering team, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Your roadmap is growing faster than recruiting can keep up. Hire tech talent for scale-ups: vetted engineers, whole engineering squads and engineering leaders on predictable monthly costs.
          </p>
          {" "}
          <div className="hod-hero-ctas">
            <a className="btn" href="#callback">
              Book a Meeting
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <div className="bz-vis" aria-label="Add a product squad: $32,500 a month with RapidBrains versus $113,021 hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Add a product squad
            </span>
            <span className="bz-live">
              <i />
              Ready in 24 h
            </span>
          </div>
          {" "}
          <div className="bz-roles" aria-label="Team roles">
            <span>
              Eng. manager
            </span>
            <span>
              Product manager
            </span>
            <span>
              Full-stack
            </span>
            <span>
              QA
            </span>
            <span>
              Designer
            </span>
          </div>
          {" "}
          <div className="bz-save">
            <strong>
              71%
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
                  $113,021/mo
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
                  $32,500/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "29%" } as CSSProperties} />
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
