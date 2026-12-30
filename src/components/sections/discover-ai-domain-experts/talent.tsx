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
              Domain experts with verified credentials, open to new AI projects this week. Filter by availability, seniority, region and engagement type.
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
              <option value="project">{"Project-based (ongoing)"}</option>
              <option value="task">{"One-time tasks"}</option>
              <option value="pt">{"Part-time"}</option>
              <option value="ft">{"Full-time"}</option>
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
          <article className="talent-card dc-bcard" data-search="senior physician, internal medicine clinical qa rlhf rubrics english" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample expert photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Dr. Ananya R.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Physician, Internal Medicine
              </h3>
              <small>
                Chennai, India · 9 years clinical · 1,200+ AI tasks reviewed
              </small>
              <div className="skill-tags">
                <span>
                  Clinical QA
                </span>
                <span>
                  RLHF
                </span>
                <span>
                  Rubrics
                </span>
                <span>
                  English
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $40–55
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
          <article className="talent-card dc-bcard" data-search={"lead corporate & contract lawyer contract review legal reasoning german model grading"} data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1770058428099-f2d64ab34006?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample expert photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Markus W.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                {"Corporate & Contract Lawyer"}
              </h3>
              <small>
                Munich, Germany · 11 years · German and EU law
              </small>
              <div className="skill-tags">
                <span>
                  Contract review
                </span>
                <span>
                  Legal reasoning
                </span>
                <span>
                  German
                </span>
                <span>
                  Model grading
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $60–80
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
          <article className="talent-card dc-bcard" data-search="senior investment banking analyst, cfa dcf models excel prompt writing evaluation" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample expert photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Priya N.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Investment Banking Analyst, CFA
              </h3>
              <small>
                {"Mumbai, India · 7 years · M&A and valuation"}
              </small>
              <div className="skill-tags">
                <span>
                  DCF models
                </span>
                <span>
                  Excel
                </span>
                <span>
                  Prompt writing
                </span>
                <span>
                  Evaluation
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $45–60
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
          <article className="talent-card dc-bcard" data-search="senior senior software engineer python typescript code review swe tasks" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1730458001174-37727302f4a1?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample expert photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Arjun S.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Software Engineer
              </h3>
              <small>
                Kochi, India · 10 years · 3,000+ code tasks graded
              </small>
              <div className="skill-tags">
                <span>
                  Python
                </span>
                <span>
                  TypeScript
                </span>
                <span>
                  Code review
                </span>
                <span>
                  SWE tasks
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $35–45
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
          <article className="talent-card dc-bcard" data-search="lead chemist, phd organic chemistry lab methods fact-checking spanish" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample expert photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Dr. Felipe R.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Chemist, PhD
              </h3>
              <small>
                São Paulo, Brazil · 8 years research · STEM reasoning
              </small>
              <div className="skill-tags">
                <span>
                  Organic chemistry
                </span>
                <span>
                  Lab methods
                </span>
                <span>
                  Fact-checking
                </span>
                <span>
                  Spanish
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $40–50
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
          <article className="talent-card dc-bcard" data-search="mid-level public health specialist, mph epidemiology statistics fact-checking hindi" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1737574994780-e31827afaed7?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample expert photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Rahul V.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Public Health Specialist, MPH
              </h3>
              <small>
                Delhi, India · 5 years · epidemiology and data
              </small>
              <div className="skill-tags">
                <span>
                  Epidemiology
                </span>
                <span>
                  Statistics
                </span>
                <span>
                  Fact-checking
                </span>
                <span>
                  Hindi
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $30–40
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
              Staff your AI training project.
            </h3>
            <p>
              Match on domain, language, credentials and rate.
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
