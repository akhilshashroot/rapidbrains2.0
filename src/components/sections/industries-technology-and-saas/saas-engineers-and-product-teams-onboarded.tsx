import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function SaasEngineersAndProductTeamsOnboardedSection() {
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
              {"Technology & SaaS"}
            </b>
          </nav>
          {" "}
          <h1>
            {"SaaS engineers and product teams, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire SaaS developers for what you’re building: see the team it needs, what it costs and how much further your engineering budget goes. Every engineer is vetted on SaaS stacks, multi-tenant architecture and secure delivery.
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
        <div className="bz-vis" aria-label="Scale the platform: $42,120 a month with RapidBrains versus $146,875 a month hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Scale the platform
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
              Frontend
            </span>
            <span>
              DevOps
            </span>
            <span>
              Data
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
                  $146,875/mo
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
                  $42,120/mo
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
