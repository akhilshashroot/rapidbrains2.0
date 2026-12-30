import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function SpecialistEngineersForTechCompaniesOnboardedSection() {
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
              Technology Companies
            </b>
          </nav>
          {" "}
          <h1>
            {"Specialist engineers for tech companies, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Add engineering capacity with the specialists your teams are missing, from AI and platform to security and data, without pausing delivery or lowering your hiring bar.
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
        <div className="bz-vis" aria-label="Add AI capability: $29,987 a month with RapidBrains versus $100,000 hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Add AI capability
            </span>
            <span className="bz-live">
              <i />
              Ready in 24 h
            </span>
          </div>
          {" "}
          <div className="bz-roles" aria-label="Team roles">
            <span>
              Staff engineer
            </span>
            <span>
              AI / LLM
            </span>
            <span>
              MLOps
            </span>
            <span>
              Data
            </span>
          </div>
          {" "}
          <div className="bz-save">
            <strong>
              70%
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
                  $100,000/mo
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
                  $29,987/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "30%" } as CSSProperties} />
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
