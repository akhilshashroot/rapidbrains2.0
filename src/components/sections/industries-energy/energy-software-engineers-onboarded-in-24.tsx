import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function EnergySoftwareEngineersOnboardedIn24Section() {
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
              {"Energy & Utilities"}
            </b>
          </nav>
          {" "}
          <h1>
            {"Energy software engineers, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire energy software engineers for your initiative: see the team it needs and what it costs. Every engineer is vetted on grid, metering and energy data systems, built to utility standards and security rules.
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
        <div className="bz-vis" aria-label="Grid modernisation: $32,153 a month with RapidBrains versus $103,646 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Grid modernisation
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
              Grid software
            </span>
            <span>
              Backend
            </span>
            <span>
              OT security
            </span>
            <span>
              QA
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
                  $103,646/mo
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
                  $32,153/mo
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
              +17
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
