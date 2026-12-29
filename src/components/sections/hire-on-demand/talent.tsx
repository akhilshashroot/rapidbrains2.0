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
                for contract work.
              </span>
            </h2>
            <p>
              A sample of on-demand developers and engineers open to contract work. Rates are indicative.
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
          <article className="talent-card" data-search="senior backend java spring boot kafka aws payments" data-level="Senior">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="AK" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-1048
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
          <article className="talent-card" data-search="lead frontend react typescript next.js design systems saas" data-level="Lead">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1752737780254-7fa0f9f2650a?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="RS" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-2091
              </span>
            </div>
            <h3>
              Lead Frontend Engineer
            </h3>
            <p className="talent-location">
              Kochi, India · 10 years
            </p>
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
            <div className="talent-bottom">
              <div>
                <strong>
                  $25–32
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
          <article className="talent-card" data-search="mid-level devops kubernetes terraform azure ci cd cloud" data-level="Mid-level">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="MP" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-3176
              </span>
            </div>
            <h3>
              DevOps Engineer
            </h3>
            <p className="talent-location">
              Pune, India · 5 years
            </p>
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
          <article className="talent-card" data-search="senior ai engineer llm rag python" data-level="Senior">
            <div className="talent-avatar avatar-violet">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="NV" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-4410
              </span>
            </div>
            <h3>
              Senior AI Engineer
            </h3>
            <p className="talent-location">
              Hyderabad, India · 7 years
            </p>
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
            <div className="talent-bottom">
              <div>
                <strong>
                  $30–40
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
          <article className="talent-card" data-search="mid-level python django fastapi" data-level="Mid-level">
            <div className="talent-avatar avatar-blue">
              <img src={"https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="JD" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-5127
              </span>
            </div>
            <h3>
              Python Developer
            </h3>
            <p className="talent-location">
              Warsaw, Poland · 4 years
            </p>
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
          <article className="talent-card" data-search="lead mobile ios swift" data-level="Lead">
            <div className="talent-avatar avatar-peach">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=120&h=120&q=80"} alt="LC" loading="lazy" decoding="async" />
            </div>
            <div className="talent-meta">
              <span className="talent-status">
                Available for interview
              </span>
              <span>
                RB-6283
              </span>
            </div>
            <h3>
              Lead iOS Engineer
            </h3>
            <p className="talent-location">
              São Paulo, Brazil · 9 years
            </p>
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
            <div className="talent-bottom">
              <div>
                <strong>
                  $27–34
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
              Find your exact match.
            </h3>
            <p>
              Filter by stack, seniority, rate and working hours.
            </p>
            <a className="btn" href="#">
              Browse all talent
            </a>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
