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
              {"Recently employed "}
              <span className="muted-word">
                through our EOR.
              </span>
            </h2>
            <p>
              Illustrative examples of hires our clients brought on board. Salaries stay between you and your employee; we add one flat fee.
            </p>
          </div>
          {" "}
          <div className="hod-bigstat">
            <strong>
              1
            </strong>
            <span>
              Monthly invoice for salary, costs and fee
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
              Europe
            </button>
            <button data-f="Lead">
              Asia
            </button>
            <button data-f="Mid-level">
              Americas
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
          <article className="talent-card" data-search="senior data engineer spark airflow dbt" data-level="Europe">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="AK" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Employed via EOR
              </span>
              <span>
                EOR-2210
              </span>
            </div>
            <h3>
              Senior Data Engineer
            </h3>
            <p className="talent-location">
              Lisbon, Portugal · onboarded in 6 days
            </p>
            <div className="skill-tags">
              <span>
                Spark
              </span>
              <span>
                Airflow
              </span>
              <span>
                dbt
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  <small>
                    {"From "}
                  </small>
                  $199
                </strong>
                <small>
                  {" / month · EOR fee"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="product designer figma research design systems" data-level="Europe">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1752737780254-7fa0f9f2650a?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="RS" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Employed via EOR
              </span>
              <span>
                EOR-2234
              </span>
            </div>
            <h3>
              Product Designer
            </h3>
            <p className="talent-location">
              Kraków, Poland · onboarded in 7 days
            </p>
            <div className="skill-tags">
              <span>
                Figma
              </span>
              <span>
                Research
              </span>
              <span>
                Design systems
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  <small>
                    {"From "}
                  </small>
                  $199
                </strong>
                <small>
                  {" / month · EOR fee"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="lead backend engineer java kafka aws" data-level="Asia">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="MP" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Employed via EOR
              </span>
              <span>
                EOR-2251
              </span>
            </div>
            <h3>
              Lead Backend Engineer
            </h3>
            <p className="talent-location">
              Bengaluru, India · onboarded in 5 days
            </p>
            <div className="skill-tags">
              <span>
                Java
              </span>
              <span>
                Kafka
              </span>
              <span>
                AWS
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  <small>
                    {"From "}
                  </small>
                  $199
                </strong>
                <small>
                  {" / month · EOR fee"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="customer success manager saas onboarding spanish" data-level="Americas">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="NV" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Employed via EOR
              </span>
              <span>
                EOR-2267
              </span>
            </div>
            <h3>
              Customer Success Manager
            </h3>
            <p className="talent-location">
              Mexico City, Mexico · onboarded in 8 days
            </p>
            <div className="skill-tags">
              <span>
                SaaS
              </span>
              <span>
                Onboarding
              </span>
              <span>
                Spanish
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  <small>
                    {"From "}
                  </small>
                  $199
                </strong>
                <small>
                  {" / month · EOR fee"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="devops engineer kubernetes terraform gcp" data-level="Asia">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="JD" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Employed via EOR
              </span>
              <span>
                EOR-2289
              </span>
            </div>
            <h3>
              DevOps Engineer
            </h3>
            <p className="talent-location">
              Manila, Philippines · onboarded in 6 days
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
                  <small>
                    {"From "}
                  </small>
                  $199
                </strong>
                <small>
                  {" / month · EOR fee"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          {" "}
          <article className="talent-card" data-search="sales engineer pre-sales apis portuguese" data-level="Americas">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="LC" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Employed via EOR
              </span>
              <span>
                EOR-2301
              </span>
            </div>
            <h3>
              Sales Engineer
            </h3>
            <p className="talent-location">
              São Paulo, Brazil · onboarded in 9 days
            </p>
            <div className="skill-tags">
              <span>
                Pre-sales
              </span>
              <span>
                APIs
              </span>
              <span>
                Portuguese
              </span>
            </div>
            <div className="talent-bottom">
              <div>
                <strong>
                  <small>
                    {"From "}
                  </small>
                  $199
                </strong>
                <small>
                  {" / month · EOR fee"}
                </small>
              </div>
              <a href="#callback">
                View profile
              </a>
            </div>
          </article>
          <div className="hod-slide-end">
            <span>
              EOR services
            </span>
            <h3>
              Already found your hire?
            </h3>
            <p>
              Tell us the country and salary. We send a cost estimate the same day.
            </p>
            <a className="btn" href="#">
              Get an EOR quote
            </a>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
