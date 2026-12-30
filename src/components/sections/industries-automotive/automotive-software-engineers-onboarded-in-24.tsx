import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function AutomotiveSoftwareEngineersOnboardedIn24Section() {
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
              {"Automotive & Mobility"}
            </b>
          </nav>
          {" "}
          <h1>
            {"Automotive software engineers, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire automotive software engineers for your programme: see the team it needs and what it costs. Every engineer is vetted on embedded, safety-critical and connected-vehicle work, from ECU to cloud.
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
        <div className="bz-vis" aria-label="Embedded ECU software: $31,113 a month with RapidBrains versus $98,958 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Embedded ECU software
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
              Embedded
            </span>
            <span>
              Functional safety
            </span>
            <span>
              HIL / SIL test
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
                  $98,958/mo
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
                  $31,113/mo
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
