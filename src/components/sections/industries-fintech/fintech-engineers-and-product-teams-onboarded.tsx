import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function FintechEngineersAndProductTeamsOnboardedSection() {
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
              {"Fintech & Financial Services"}
            </b>
          </nav>
          {" "}
          <h1>
            {"Fintech engineers and product teams, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire fintech developers for what you’re building: see the team it needs and what it costs. Every engineer is vetted on payment flows, ledgers, security and the compliance work regulated finance demands.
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
        <div className="bz-vis" aria-label="Build payment flows: $36,313 a month with RapidBrains versus $120,833 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Build payment flows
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
              Payments
            </span>
            <span>
              Backend
            </span>
            <span>
              Security
            </span>
            <span>
              QA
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
                  $120,833/mo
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
                  $36,313/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "30%" } as CSSProperties} />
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
