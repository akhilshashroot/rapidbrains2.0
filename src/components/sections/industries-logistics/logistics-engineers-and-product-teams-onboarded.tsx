import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function LogisticsEngineersAndProductTeamsOnboardedSection() {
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
              {"Logistics & Supply Chain"}
            </b>
          </nav>
          {" "}
          <h1>
            {"Logistics engineers and product teams, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire logistics software developers for what you’re building: see the team it needs and what it costs. Every engineer is vetted on the systems behind shipments, warehouses and routes, where uptime and data accuracy matter.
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
        <div className="bz-vis" aria-label="Real-time visibility: $35,013 a month with RapidBrains versus $119,271 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Real-time visibility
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
              Backend
            </span>
            <span>
              Integrations
            </span>
            <span>
              Data
            </span>
            <span>
              Mobile
            </span>
            <span>
              DevOps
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
                  $119,271/mo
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
                  $35,013/mo
                </b>
              </div>
              <div className="bz-tr">
                <i style={{ "--w": "29%" } as CSSProperties} />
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
