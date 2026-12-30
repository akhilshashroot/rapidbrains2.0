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
              {"Available "}
              <span className="muted-word">
                right now.
              </span>
            </h2>
            <p>
              Specialists with recent, referenceable project work who can start this week. Filter by availability, seniority, region and engagement type.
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
          <div className="rb-tf" id="rbTf" role="group" aria-label="Filter available talent">
            {" "}
            <select data-k="avail" aria-label="Availability">
              <option value="">{"Availability"}</option>
              <option value="now">{"Available now"}</option>
              <option value="1w">{"Within 1 week"}</option>
              <option value="2w">{"Within 2 weeks"}</option>
              <option value="30d">{"Within 30 days"}</option>
            </select>
            {" "}
            <select data-k="level" aria-label="Seniority">
              <option value="">{"Seniority"}</option>
              <option value="Mid-level">{"Mid-level"}</option>
              <option value="Senior">{"Senior"}</option>
              <option value="Lead">{"Lead"}</option>
            </select>
            {" "}
            <select data-k="region" aria-label="Region and time zone">
              <option value="">{"Region & time zone"}</option>
              <option value="india">{"India (IST, CET overlap)"}</option>
              <option value="ce">{"Central Europe (CET)"}</option>
              <option value="ee">{"Eastern Europe (EET)"}</option>
              <option value="latam">{"Latin America (US overlap)"}</option>
              <option value="sea">{"Southeast Asia"}</option>
            </select>
            {" "}
            <select data-k="eng" aria-label="Engagement type">
              <option value="">{"Engagement type"}</option>
              <option value="contract">{"Contract (hourly)"}</option>
              <option value="team">{"Dedicated team"}</option>
              <option value="perm">{"Permanent hire"}</option>
              <option value="pt">{"Part-time"}</option>
            </select>
            {" "}
          </div>
          <div className="hod-chips" id="talentChips" style={{ display: "none" }}>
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
          <article className="talent-card dc-bcard" data-search="senior senior cloud migration engineer aws terraform landing zones migration hub" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1737574994780-e31827afaed7?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Rohan P.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Cloud Migration Engineer
              </h3>
              <small>
                Pune, India · 9 years
              </small>
              <div className="skill-tags">
                <span>
                  AWS
                </span>
                <span>
                  Terraform
                </span>
                <span>
                  Landing zones
                </span>
                <span>
                  Migration Hub
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $26–33
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="lead lead security engineer pen testing iam iso 27001 devsecops" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1739785248579-cd43cdaac06b?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Kavya S.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Security Engineer
              </h3>
              <small>
                Bengaluru, India · 11 years
              </small>
              <div className="skill-tags">
                <span>
                  Pen testing
                </span>
                <span>
                  IAM
                </span>
                <span>
                  ISO 27001
                </span>
                <span>
                  DevSecOps
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $34–42
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="mid-level integration engineer rest kafka mulesoft" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1730458001174-37727302f4a1?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Deepak V.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Integration Engineer
              </h3>
              <small>
                Chennai, India · 5 years
              </small>
              <div className="skill-tags">
                <span>
                  REST
                </span>
                <span>
                  Kafka
                </span>
                <span>
                  MuleSoft
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $19–25
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="senior senior site reliability engineer kubernetes prometheus incident response" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Sneha K.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Site Reliability Engineer
              </h3>
              <small>
                Hyderabad, India · 8 years
              </small>
              <div className="skill-tags">
                <span>
                  Kubernetes
                </span>
                <span>
                  Prometheus
                </span>
                <span>
                  Incident response
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $26–32
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="mid-level payments engineer stripe adyen psd2 node.js" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1770058428099-f2d64ab34006?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Marek H.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Payments Engineer
              </h3>
              <small>
                Prague, Czechia · 5 years
              </small>
              <div className="skill-tags">
                <span>
                  Stripe
                </span>
                <span>
                  Adyen
                </span>
                <span>
                  PSD2
                </span>
                <span>
                  Node.js
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $20–26
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="lead lead modernisation architect java cobol microservices" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Diego A.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Modernisation Architect
              </h3>
              <small>
                Buenos Aires, Argentina · 13 years
              </small>
              <div className="skill-tags">
                <span>
                  Java
                </span>
                <span>
                  COBOL
                </span>
                <span>
                  Microservices
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $36–45
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          <div className="hod-slide-end">
            <span>
              500k+ profiles
            </span>
            <h3>
              Match the project, not just the CV.
            </h3>
            <p>
              Filter by expertise, project type, seniority and rate.
            </p>
            <a className="btn" href="#callback">
              Book a Meeting
            </a>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
