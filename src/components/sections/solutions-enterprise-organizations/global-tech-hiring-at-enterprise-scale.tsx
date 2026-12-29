import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function GlobalTechHiringAtEnterpriseScaleSection() {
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
              Enterprise Organizations
            </b>
          </nav>
          {" "}
          <h1>
            {"Global tech hiring at enterprise scale, "}
            <span>
              onboarded in 24 hours.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            One partner for enterprise IT staffing: contract, team and permanent tech hiring in 85+ countries, with one contract, consolidated reporting and employment that passes procurement and audit.
          </p>
          {" "}
          <div className="hod-hero-ctas">
            <a className="btn" href="#callback">
              Book a Call
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <div className="bz-vis" aria-label="Modernise legacy systems: $35,447 a month with RapidBrains versus $118,750 hiring locally">
          {" "}
          <div className="bz-top">
            <span className="bz-eb">
              Modernise legacy systems
            </span>
            <span className="bz-live">
              <i />
              Ready in 24 h
            </span>
          </div>
          {" "}
          <div className="bz-roles" aria-label="Team roles">
            <span>
              Delivery lead
            </span>
            <span>
              Architect
            </span>
            <span>
              Backend
            </span>
            <span>
              DevOps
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
                  $118,750/mo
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
                  $35,447/mo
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
