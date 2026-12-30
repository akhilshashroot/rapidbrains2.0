import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function HealthcareEngineersAndProductTeamsOnboardedSection() {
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
              {"Healthcare & Life Sciences"}
            </b>
          </nav>
          {" "}
          <h1>
            {"Healthcare engineers and product teams, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire healthcare software developers for what you’re building: see the team it needs and what it costs. Every engineer is vetted on interoperability, privacy and the quality evidence regulated health software requires.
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
        <div className="bz-vis" aria-label="Integrate with EHRs: $31,200 a month with RapidBrains versus $102,083 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Integrate with EHRs
            </span>
            <span className="bz-live">
              <i />
              Ready in 24 h
            </span>
          </div>
          {" "}
          <div className="bz-roles" aria-label="Team roles">
            <span>
              Architect
            </span>
            <span>
              HL7 / FHIR
            </span>
            <span>
              Backend
            </span>
            <span>
              {"QA & validation"}
            </span>
          </div>
          {" "}
          <div className="bz-save">
            <strong>
              69%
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
                  $102,083/mo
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
                  $31,200/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "31%" } as CSSProperties} />
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <div className="bz-extra">
            <span>
              Extra engineers on a $1M budget
            </span>
            <b>
              +18
            </b>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
