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
              {"Open to "}
              <span className="muted-word">
                permanent roles.
              </span>
            </h2>
            <p>
              A sample of pre-vetted developers looking for permanent positions. Expected salaries are indicative.
            </p>
          </div>
          {" "}
          <div className="hod-bigstat">
            <strong>
              500k+
            </strong>
            <span>
              Vetted talents across 85+ countries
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
              Leadership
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
          <article className="talent-card" data-search="engineering manager people leadership delivery java" data-level="Leadership">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="AK" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Open to offers
              </span>
              <span>
                RB-P-1102
              </span>
            </div>
            <h3>
              Engineering Manager
            </h3>
            <p className="talent-location">
              Berlin, Germany · 12 years
            </p>
            <div className="skill-tags">
              <span>
                People leadership
              </span>
              <span>
                Delivery
              </span>
              <span>
                Java
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $105–120k
                </strong>
                <small>
                  {" / year · expected"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="senior backend engineer go kafka postgresql" data-level="Senior">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1752737780254-7fa0f9f2650a?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="RS" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Open to offers
              </span>
              <span>
                RB-P-1137
              </span>
            </div>
            <h3>
              Senior Backend Engineer
            </h3>
            <p className="talent-location">
              Bengaluru, India · 8 years
            </p>
            <div className="skill-tags">
              <span>
                Go
              </span>
              <span>
                Kafka
              </span>
              <span>
                PostgreSQL
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $38–46k
                </strong>
                <small>
                  {" / year · expected"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="lead data engineer spark snowflake dbt" data-level="Lead">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="MP" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Open to offers
              </span>
              <span>
                RB-P-1174
              </span>
            </div>
            <h3>
              Lead Data Engineer
            </h3>
            <p className="talent-location">
              Warsaw, Poland · 10 years
            </p>
            <div className="skill-tags">
              <span>
                Spark
              </span>
              <span>
                Snowflake
              </span>
              <span>
                dbt
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $62–72k
                </strong>
                <small>
                  {" / year · expected"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="senior ml engineer pytorch mlops llms" data-level="Senior">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="NV" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Open to offers
              </span>
              <span>
                RB-P-1190
              </span>
            </div>
            <h3>
              Senior ML Engineer
            </h3>
            <p className="talent-location">
              Kochi, India · 7 years
            </p>
            <div className="skill-tags">
              <span>
                PyTorch
              </span>
              <span>
                MLOps
              </span>
              <span>
                LLMs
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $44–54k
                </strong>
                <small>
                  {" / year · expected"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="head of engineering org design hiring saas" data-level="Leadership">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="JD" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Open to offers
              </span>
              <span>
                RB-P-1215
              </span>
            </div>
            <h3>
              Head of Engineering
            </h3>
            <p className="talent-location">
              Lisbon, Portugal · 15 years
            </p>
            <div className="skill-tags">
              <span>
                Org design
              </span>
              <span>
                Hiring
              </span>
              <span>
                SaaS
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $110–130k
                </strong>
                <small>
                  {" / year · expected"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="lead mobile engineer swift kotlin flutter" data-level="Lead">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="LC" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Open to offers
              </span>
              <span>
                RB-P-1238
              </span>
            </div>
            <h3>
              Lead Mobile Engineer
            </h3>
            <p className="talent-location">
              Mexico City, Mexico · 9 years
            </p>
            <div className="skill-tags">
              <span>
                Swift
              </span>
              <span>
                Kotlin
              </span>
              <span>
                Flutter
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  $58–68k
                </strong>
                <small>
                  {" / year · expected"}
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
              Hiring for a hard role?
            </h3>
            <p>
              Share the brief. We’ll send a market view and a shortlist plan.
            </p>
            <a className="btn" href="#">
              Start a search
            </a>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
