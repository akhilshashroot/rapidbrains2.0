import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function EngineeringTalentForYourPortfolioOnboardedSection() {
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
              Investors
            </b>
          </nav>
          {" "}
          <h1>
            {"Engineering talent for your portfolio, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            From technical due diligence to the first 100 days and beyond, give every portfolio company vetted engineers, interim leaders and teams on one set of portfolio terms.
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
        <div className="bz-vis" aria-label="First 100 days: $31,547 a month with RapidBrains versus $96,875 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              First 100 days
            </span>
            <span className="bz-live">
              <i />
              Ready in 24 h
            </span>
          </div>
          {" "}
          <div className="bz-roles" aria-label="Team roles">
            <span>
              Fractional CTO
            </span>
            <span>
              Eng. manager
            </span>
            <span>
              Backend
            </span>
            <span>
              DevOps
            </span>
          </div>
          {" "}
          <div className="bz-save">
            <strong>
              67%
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
                  $96,875/mo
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
                  $31,547/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "33%" } as CSSProperties} />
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
              +14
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
