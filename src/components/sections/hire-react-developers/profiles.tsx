/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function ProfilesSection() {
  return (
    <section className="content-section talent-section hod-talent" id="profiles">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-talent-head">
          {" "}
          <div>
            <h2>
              {"Vetted engineers "}
              <span className="muted-word">
                ready to interview.
              </span>
            </h2>
            <p>
              A sample of engineers who passed our 5-stage vetting this month, across every stack we hire for. Each profile shows how they scored, not just what they list. Rates are indicative.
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
          {" "}
          <div className="rbh-filters">
            {" "}
            <div className="hod-chips" id="talentChips" role="group" aria-label="Engineer type">
              <button type="button" className="on" data-f="all">
                All
              </button>
              <button type="button" data-f="frontend">
                Front-end
              </button>
              <button type="button" data-f="backend">
                Back-end
              </button>
              <button type="button" data-f="mobile">
                Mobile
              </button>
              <button type="button" data-f="cloud">
                {"Cloud & DevOps"}
              </button>
              <button type="button" data-f="data">
                {"Data & AI"}
              </button>
              <button type="button" data-f="qa">
                {"QA & testing"}
              </button>
            </div>
            {" "}
            <div className="rbh-fsel">
              {" "}
              <select id="fLv" aria-label="Seniority">
                <option value="all">{"Any level"}</option>
                <option value="Lead">{"Lead"}</option>
                <option value="Senior">{"Senior"}</option>
                <option value="Mid-level">{"Mid-level"}</option>
              </select>
              {" "}
              <select id="fCountry" aria-label="Country">
                <option value="all">{"All countries"}</option>
                <option value="brazil">{"Brazil"}</option>
                <option value="mexico">{"Mexico"}</option>
                <option value="philippines">{"Philippines"}</option>
                <option value="poland">{"Poland"}</option>
                <option value="romania">{"Romania"}</option>
              </select>
              {" "}
              <select id="fTz" aria-label="Time-zone overlap">
                <option value="all">{"Any time zone"}</option>
                <option value="eu">{"Germany / CET hours"}</option>
                <option value="us">{"US hours"}</option>
                <option value="apac">{"APAC hours"}</option>
              </select>
              {" "}
              <select id="fEng" aria-label="Engagement">
                <option value="all">{"Any engagement"}</option>
                <option value="contract">{"Contract"}</option>
                <option value="fulltime">{"Full-time"}</option>
                <option value="parttime">{"Part-time"}</option>
              </select>
              {" "}
              <button type="button" className="rbh-freset" id="fReset" hidden>
                Reset
              </button>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="hod-slide-nav">
            <button type="button" id="tPrev" aria-label="Previous profiles">
              ←
            </button>
            <button type="button" id="tNext" aria-label="Next profiles">
              →
            </button>
          </div>
          {" "}
        </div>
        {" "}
        <p className="rbh-typenote" id="typeNote" />
        {" "}
        <div className="talent-grid hod-slider" id="talentGrid">
          {" "}
          <article className="talent-card dc-bcard" data-type="frontend backend" data-level="Senior" data-country="poland" data-tz="eu" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={asset("/assets/d2742940.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Tomasz K.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Full-Stack Engineer
              </h3>
              <small>
                Kraków, Poland · 8 years · CET hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    94/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C1
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 3%
                </span>
              </div>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  Node.js
                </span>
                <span>
                  TypeScript
                </span>
                <span>
                  AWS
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $36–42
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
          <article className="talent-card dc-bcard" data-type="backend" data-level="Senior" data-country="romania" data-tz="eu" data-eng="contract fulltime parttime">
            <div className="dc-b-ph">
              <img src={asset("/assets/34cb0a12.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Ioana C.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Backend Engineer
              </h3>
              <small>
                Cluj-Napoca, Romania · 9 years · CET hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    96/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C2
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 2%
                </span>
              </div>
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
                  PostgreSQL
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $40–48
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
          <article className="talent-card dc-bcard" data-type="cloud" data-level="Lead" data-country="brazil" data-tz="us" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={asset("/assets/6758fc11.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Lucas M.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                {"Lead Cloud & DevOps Engineer"}
              </h3>
              <small>
                São Paulo, Brazil · 11 years · US hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    95/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C1
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 2%
                </span>
              </div>
              <div className="skill-tags">
                <span>
                  AWS
                </span>
                <span>
                  Kubernetes
                </span>
                <span>
                  Terraform
                </span>
                <span>
                  CI/CD
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $48–56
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
          <article className="talent-card dc-bcard" data-type="data" data-level="Senior" data-country="poland" data-tz="eu" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={asset("/assets/fe712465.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Kasia W.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                {"Data & AI Engineer"}
              </h3>
              <small>
                Warsaw, Poland · 6 years · CET hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    93/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C1
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 3%
                </span>
              </div>
              <div className="skill-tags">
                <span>
                  Python
                </span>
                <span>
                  PyTorch
                </span>
                <span>
                  {"LLMs & RAG"}
                </span>
                <span>
                  Databricks
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $38–44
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
          <article className="talent-card dc-bcard" data-type="mobile" data-level="Senior" data-country="philippines" data-tz="apac us" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={asset("/assets/81ee526b.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Jose R.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Mobile Engineer
              </h3>
              <small>
                Manila, Philippines · 7 years · US hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    92/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C1
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 4%
                </span>
              </div>
              <div className="skill-tags">
                <span>
                  Flutter
                </span>
                <span>
                  Swift
                </span>
                <span>
                  Kotlin
                </span>
                <span>
                  React Native
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $30–36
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
          <article className="talent-card dc-bcard" data-type="qa" data-level="Senior" data-country="romania" data-tz="eu" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={asset("/assets/771e97d5.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Elena D.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior QA Automation Engineer
              </h3>
              <small>
                Bucharest, Romania · 7 years · CET hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    91/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C2
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 4%
                </span>
              </div>
              <div className="skill-tags">
                <span>
                  Playwright
                </span>
                <span>
                  Cypress
                </span>
                <span>
                  Python
                </span>
                <span>
                  CI/CD
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $30–36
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
          <article className="talent-card dc-bcard" data-type="frontend" data-level="Mid-level" data-country="mexico" data-tz="us" data-eng="contract parttime">
            <div className="dc-b-ph">
              <img src={asset("/assets/fbc85131.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Diego G.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Front-end Developer
              </h3>
              <small>
                Guadalajara, Mexico · 4 years · US hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    89/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C1
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 5%
                </span>
              </div>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  Angular
                </span>
                <span>
                  TypeScript
                </span>
                <span>
                  Tailwind CSS
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $26–32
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
          <article className="talent-card dc-bcard" data-type="backend frontend" data-level="Lead" data-country="brazil" data-tz="us" data-eng="fulltime">
            <div className="dc-b-ph">
              <img src={asset("/assets/fcbeb838.jpg")} alt="Sample engineer photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Mateus A.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Full-Stack Engineer
              </h3>
              <small>
                Curitiba, Brazil · 10 years · US hours
              </small>
              <div className="dc-b-vet" aria-label="Vetting results">
                <span>
                  <i>
                    ✓
                  </i>
                  5-stage vetted
                </span>
                <span>
                  {"Tech score "}
                  <b>
                    95/100
                  </b>
                </span>
                <span>
                  {"English "}
                  <b>
                    C1
                  </b>
                </span>
                <span className="dc-b-top3">
                  Top 2%
                </span>
              </div>
              <div className="skill-tags">
                <span>
                  Python
                </span>
                <span>
                  Django
                </span>
                <span>
                  Vue.js
                </span>
                <span>
                  PostgreSQL
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $44–50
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
          <div className="hod-slide-end">
            <span>
              500k+ profiles
            </span>
            <h3>
              Need a different stack?
            </h3>
            <p>
              Tell us the skills, seniority and working hours. Lens AI builds your shortlist in 24 hours.
            </p>
            <a className="btn" href="#callback">
              Get a Lens AI shortlist
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <div className="rbh-empty" id="talentEmpty" hidden>
          {"No sample profiles match these filters. "}
          <a href="#callback">
            Book a Meeting
          </a>
          {" and Lens AI will search the full network."}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
