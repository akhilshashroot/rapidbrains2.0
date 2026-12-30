import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function ECommerceEngineersAndProductTeamsSection() {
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
              {"E-commerce & Retail"}
            </b>
          </nav>
          {" "}
          <h1>
            {"E-commerce engineers and product teams, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire e-commerce developers for what you’re building: see the team it needs and what it costs. Every engineer is vetted on commerce platforms, performance and the integrations that keep orders flowing.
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
        <div className="bz-vis" aria-label="Go headless: $27,820 a month with RapidBrains versus $94,792 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Go headless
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
              Commerce
            </span>
            <span>
              Frontend
            </span>
            <span>
              QA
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
                  $94,792/mo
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
                  $27,820/mo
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
              +20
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
