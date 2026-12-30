import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function IndustrialSoftwareEngineersOnboardedIn24Section() {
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
              {"Manufacturing & Industrial"}
            </b>
          </nav>
          {" "}
          <h1>
            {"Industrial software engineers, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire manufacturing software engineers for your initiative: see the team it needs and what it costs. Every engineer is vetted on shop-floor systems, industrial data and the integration work that links plant and enterprise.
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
        <div className="bz-vis" aria-label="Connect the plant (IIoT): $31,720 a month with RapidBrains versus $100,000 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Connect the plant (IIoT)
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
              IIoT / Edge
            </span>
            <span>
              SCADA
            </span>
            <span>
              Data
            </span>
            <span>
              DevOps
            </span>
          </div>
          {" "}
          <div className="bz-save">
            <strong>
              68%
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
                  $31,720/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "32%" } as CSSProperties} />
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
