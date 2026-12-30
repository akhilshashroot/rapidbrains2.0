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
              A sample of vetted talent open to new engagements this week. Rates are indicative. Filter by availability, seniority, region and engagement type.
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
          <article className="talent-card dc-bcard" data-search="senior backend java spring boot kafka aws payments" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1737574994780-e31827afaed7?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Arjun K.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Backend Engineer
              </h3>
              <small>
                Bengaluru, India · 8 years
              </small>
              <div className="skill-tags">
                <span>
                  Java
                </span>
                <span>
                  Spring Boot
                </span>
                <span>
                  Kafka
                </span>
                <span>
                  AWS
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $22–28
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
          <article className="talent-card dc-bcard" data-search="lead frontend react typescript next.js design systems saas" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Riya S.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Frontend Engineer
              </h3>
              <small>
                Kochi, India · 10 years
              </small>
              <div className="skill-tags">
                <span>
                  React
                </span>
                <span>
                  TypeScript
                </span>
                <span>
                  Next.js
                </span>
                <span>
                  Design systems
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $25–32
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
          <article className="talent-card dc-bcard" data-search="mid-level devops kubernetes terraform azure ci cd cloud" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1730458001174-37727302f4a1?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Manoj P.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                DevOps Engineer
              </h3>
              <small>
                Pune, India · 5 years
              </small>
              <div className="skill-tags">
                <span>
                  Kubernetes
                </span>
                <span>
                  Terraform
                </span>
                <span>
                  Azure
                </span>
                <span>
                  CI/CD
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $19–25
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
          <article className="talent-card dc-bcard" data-search="senior ai engineer llm rag python" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Nisha V.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior AI Engineer
              </h3>
              <small>
                Hyderabad, India · 7 years
              </small>
              <div className="skill-tags">
                <span>
                  LLMs
                </span>
                <span>
                  RAG
                </span>
                <span>
                  Python
                </span>
                <span>
                  LangChain
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $30–40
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
          <article className="talent-card dc-bcard" data-search="mid-level python django fastapi" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1770058428099-f2d64ab34006?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Jakub D.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Python Developer
              </h3>
              <small>
                Warsaw, Poland · 4 years
              </small>
              <div className="skill-tags">
                <span>
                  Python
                </span>
                <span>
                  Django
                </span>
                <span>
                  FastAPI
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $19–25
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
          <article className="talent-card dc-bcard" data-search="lead mobile ios swift" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Lucas C.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead iOS Engineer
              </h3>
              <small>
                São Paulo, Brazil · 9 years
              </small>
              <div className="skill-tags">
                <span>
                  Swift
                </span>
                <span>
                  SwiftUI
                </span>
                <span>
                  CI/CD
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $27–34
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
              Find your exact match.
            </h3>
            <p>
              Filter by stack, seniority, rate and working hours.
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
