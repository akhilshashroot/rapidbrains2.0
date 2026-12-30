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
              Role-vetted people open to new engagements this week, from individual contributors to team leads. Filter by availability, seniority, region and engagement type.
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
          <article className="talent-card dc-bcard" data-search="lead tech lead java microservices aws mentoring" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1737574994780-e31827afaed7?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Karthik N.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Tech Lead
              </h3>
              <small>
                Bengaluru, India · 12 years
              </small>
              <div className="skill-tags">
                <span>
                  Java
                </span>
                <span>
                  Microservices
                </span>
                <span>
                  AWS
                </span>
                <span>
                  Mentoring
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $32–40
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
          <article className="talent-card dc-bcard" data-search="senior senior scrum master scrum safe jira kanban" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Priya D.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Scrum Master
              </h3>
              <small>
                Kochi, India · 9 years
              </small>
              <div className="skill-tags">
                <span>
                  Scrum
                </span>
                <span>
                  SAFe
                </span>
                <span>
                  Jira
                </span>
                <span>
                  Kanban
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
          <article className="talent-card dc-bcard" data-search="mid-level mobile engineer flutter dart firebase" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Adrian K.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Mobile Engineer
              </h3>
              <small>
                Bucharest, Romania · 5 years
              </small>
              <div className="skill-tags">
                <span>
                  Flutter
                </span>
                <span>
                  Dart
                </span>
                <span>
                  Firebase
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
          <article className="talent-card dc-bcard" data-search="senior senior data engineer databricks spark azure delta lake" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Ananya R.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Data Engineer
              </h3>
              <small>
                Hyderabad, India · 7 years
              </small>
              <div className="skill-tags">
                <span>
                  Databricks
                </span>
                <span>
                  Spark
                </span>
                <span>
                  Azure
                </span>
                <span>
                  Delta Lake
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $24–30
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
          <article className="talent-card dc-bcard" data-search="mid-level qa engineer selenium java api testing" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1770058428099-f2d64ab34006?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Paweł S.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                QA Engineer
              </h3>
              <small>
                Gdańsk, Poland · 4 years
              </small>
              <div className="skill-tags">
                <span>
                  Selenium
                </span>
                <span>
                  Java
                </span>
                <span>
                  API testing
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $19–24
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
          <article className="talent-card dc-bcard" data-search="lead lead solutions architect azure event-driven togaf" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Gabriel M.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Solutions Architect
              </h3>
              <small>
                Lisbon, Portugal · 14 years
              </small>
              <div className="skill-tags">
                <span>
                  Azure
                </span>
                <span>
                  Event-driven
                </span>
                <span>
                  TOGAF
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $38–48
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
              Fill the role this week.
            </h3>
            <p>
              Filter by role, seniority, rate and working hours.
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
