/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function TalentSection() {
  return (
    <section className="content-section talent-section hod-talent" id="talent">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-talent-head">
          {" "}
          <div>
            <h2>
              {"Team members "}
              <span className="muted-word">
                ready to join.
              </span>
            </h2>
            <p>
              A sample of onshore, nearshore and offshore engineers available for dedicated team engagements. Rates are indicative.
            </p>
          </div>
          {" "}
          <div className="hod-bigstat">
            <strong>
              500k+
            </strong>
            <span>
              Pre-vetted talents across 85+ countries
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hod-talent-bar">
          <div className="hod-chips" id="talentChips">
            <button className="on" data-f="all">
              All
            </button>
            <button data-f="Senior">
              Senior
            </button>
            <button data-f="Lead">
              Lead
            </button>
            <button data-f="Mid-level">
              Mid-level
            </button>
          </div>
          <div className="hod-slide-nav">
            <button type="button" id="tPrev" aria-label="Previous profiles">
              ←
            </button>
            <button type="button" id="tNext" aria-label="Next profiles">
              →
            </button>
          </div>
        </div>
        {" "}
        <div className="talent-grid hod-slider" id="talentGrid">
          <article className="talent-card" data-search="engineering team lead scrum java aws" data-level="Lead">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="AK" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-T-3012
              </span>
            </div>
            <h3>
              Engineering Team Lead
            </h3>
            <p className="talent-location">
              Pune, India · 11 years
            </p>
            <div className="skill-tags">
              <span>
                Scrum
              </span>
              <span>
                Java
              </span>
              <span>
                AWS
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $30–38
                </strong>
                <small>
                  {" / hour · indicative"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="senior full-stack engineer react node.js postgresql" data-level="Senior">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1752737780254-7fa0f9f2650a?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="RS" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-T-3047
              </span>
            </div>
            <h3>
              Senior Full-stack Engineer
            </h3>
            <p className="talent-location">
              Kochi, India · 7 years
            </p>
            <div className="skill-tags">
              <span>
                React
              </span>
              <span>
                Node.js
              </span>
              <span>
                PostgreSQL
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $22–28
                </strong>
                <small>
                  {" / hour · indicative"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="senior qa automation engineer playwright k6 ci/cd" data-level="Senior">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="MP" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-T-3065
              </span>
            </div>
            <h3>
              Senior QA Automation Engineer
            </h3>
            <p className="talent-location">
              Wrocław, Poland · 6 years
            </p>
            <div className="skill-tags">
              <span>
                Playwright
              </span>
              <span>
                k6
              </span>
              <span>
                CI/CD
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $19–25
                </strong>
                <small>
                  {" / hour · indicative"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="product designer figma design systems" data-level="Mid-level">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="NV" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-T-3088
              </span>
            </div>
            <h3>
              Product Designer
            </h3>
            <p className="talent-location">
              Bogotá, Colombia · 5 years
            </p>
            <div className="skill-tags">
              <span>
                Figma
              </span>
              <span>
                Design systems
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $19–25
                </strong>
                <small>
                  {" / hour · indicative"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="senior devops engineer kubernetes terraform gcp" data-level="Senior">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="JD" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-T-3104
              </span>
            </div>
            <h3>
              Senior DevOps Engineer
            </h3>
            <p className="talent-location">
              Hyderabad, India · 8 years
            </p>
            <div className="skill-tags">
              <span>
                Kubernetes
              </span>
              <span>
                Terraform
              </span>
              <span>
                GCP
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $24–31
                </strong>
                <small>
                  {" / hour · indicative"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="mobile engineer flutter firebase" data-level="Mid-level">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="LC" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-T-3121
              </span>
            </div>
            <h3>
              Mobile Engineer
            </h3>
            <p className="talent-location">
              Lagos, Nigeria · 5 years
            </p>
            <div className="skill-tags">
              <span>
                Flutter
              </span>
              <span>
                Firebase
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $19–25
                </strong>
                <small>
                  {" / hour · indicative"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          <div className="hod-slide-end">
            <span>
              500k+ profiles
            </span>
            <h3>
              Plan your team.
            </h3>
            <p>
              Tell us what you are building. We’ll propose the roles, seniority and budget.
            </p>
            <a className="btn" href="#">
              Build my team
            </a>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
