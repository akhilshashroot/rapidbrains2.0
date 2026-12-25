import { href } from "@/lib/paths";

export default function BrowseAnotherWaySection() {
  return (
    <section className="content-section dc-other-sec">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-split-head">
          <div>
            <h2>
              Browse another way.
            </h2>
            <p>
              Six ways into the same 500k+ vetted talent pool.
            </p>
          </div>
          <p className="hod-split-aside">
            Start from the person, the stack, the role, the skill set or the industry.
          </p>
        </div>
        {" "}
        <div className="dc-other-grid">
          {" "}
          <a className="dc-other" href={href("/discover/technology/")}>
            <i className="dc-other-arrow" aria-hidden="true">
              ↗
            </i>
            <h3>
              Browse By Technology
            </h3>
            <p>
              React, Python, AWS and 40+ more stacks.
            </p>
          </a>
          {" "}
          <a className="dc-other" href={href("/discover/roles/")}>
            <i className="dc-other-arrow" aria-hidden="true">
              ↗
            </i>
            <h3>
              Browse By Role
            </h3>
            <p>
              Backend, data, DevOps, tech leads and more.
            </p>
          </a>
          {" "}
          <a className="dc-other" href={href("/discover/expertise/")}>
            <i className="dc-other-arrow" aria-hidden="true">
              ↗
            </i>
            <h3>
              Browse By Expertise
            </h3>
            <p>
              Cloud migration, security, integrations and more.
            </p>
          </a>
          {" "}
          <a className="dc-other" href={href("/discover/industries/")}>
            <i className="dc-other-arrow" aria-hidden="true">
              ↗
            </i>
            <h3>
              Browse By Industry
            </h3>
            <p>
              Talent with fintech, healthcare, SaaS and more.
            </p>
          </a>
          {" "}
          <a className="dc-other" href={href("/discover/ai-domain-experts/")}>
            <i className="dc-other-arrow" aria-hidden="true">
              ↗
            </i>
            <h3>
              Browse AI Domain Experts
            </h3>
            <p>
              LLMs, vision, MLOps and AI governance.
            </p>
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
