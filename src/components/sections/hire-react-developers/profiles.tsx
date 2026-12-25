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
              {"React.js developers "}
              <span className="muted-word">
                ready to interview.
              </span>
            </h2>
            <p>
              Pick the kind of React.js developer you need. A sample of vetted developers open to new engagements this week; rates are indicative.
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
            <div className="hod-chips" id="talentChips" role="group" aria-label="Developer type">
              <button type="button" className="on" data-f="all">
                All
              </button>
              <button type="button" data-f="frontend">
                Front-end
              </button>
              <button type="button" data-f="fullstack">
                Full-stack
              </button>
              <button type="button" data-f="nextjs">
                Next.js
              </button>
              <button type="button" data-f="dashboards">
                Dashboards
              </button>
              <button type="button" data-f="migration">
                {"Migration & performance"}
              </button>
              <button type="button" data-f="design">
                Design systems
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
                <option value="india">{"India"}</option>
                <option value="brazil">{"Brazil"}</option>
                <option value="mexico">{"Mexico"}</option>
                <option value="poland">{"Poland"}</option>
                <option value="romania">{"Romania"}</option>
                <option value="philippines">{"Philippines"}</option>
                <option value="kenya">{"Kenya"}</option>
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
          <article className="talent-card dc-bcard" data-type="frontend nextjs dashboards migration" data-level="Senior" data-country="india" data-tz="eu apac" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?auto=format&fit=crop&crop=faces&w=300&h=400&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Arjun R.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior React.js Developer
              </h3>
              <small>
                Bengaluru, India · 7 years · CET hours
              </small>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  Next.js
                </span>
                <span>
                  TypeScript
                </span>
                <span>
                  Redux Toolkit
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $32–38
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
          <article className="talent-card dc-bcard" data-type="design frontend" data-level="Lead" data-country="brazil" data-tz="us" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1633116179568-0183958979e9?auto=format&fit=crop&crop=faces&w=300&h=400&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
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
                Lead React.js Engineer
              </h3>
              <small>
                São Paulo, Brazil · 10 years · US hours
              </small>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  Design systems
                </span>
                <span>
                  Storybook
                </span>
                <span>
                  TypeScript
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $46–52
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
          <article className="talent-card dc-bcard" data-type="fullstack" data-level="Senior" data-country="poland" data-tz="eu" data-eng="contract fulltime parttime">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1685760259914-ee8d2c92d2e0?auto=format&fit=crop&crop=faces&w=300&h=400&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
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
                Full-Stack React.js + Node.js
              </h3>
              <small>
                Kraków, Poland · 8 years · CET hours
              </small>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  Node.js
                </span>
                <span>
                  MongoDB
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
          <article className="talent-card dc-bcard" data-type="frontend" data-level="Mid-level" data-country="india" data-tz="eu apac" data-eng="contract parttime">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=300&h=400&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Sneha P.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                React.js Developer
              </h3>
              <small>
                Kochi, India · 4 years · CET hours
              </small>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  TanStack Query
                </span>
                <span>
                  Tailwind CSS
                </span>
                <span>
                  Vitest
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $24–30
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
          <article className="talent-card dc-bcard" data-type="nextjs frontend" data-level="Senior" data-country="mexico" data-tz="us" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1705645930353-0e335311ef20?auto=format&fit=crop&crop=faces&w=300&h=400&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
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
                Senior Next.js Developer
              </h3>
              <small>
                Guadalajara, Mexico · 6 years · US hours
              </small>
              <div className="skill-tags">
                <span>
                  Next.js
                </span>
                <span>
                  React.js
                </span>
                <span>
                  Headless commerce
                </span>
                <span>
                  Vercel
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
          <article className="talent-card dc-bcard" data-type="frontend migration design" data-level="Senior" data-country="romania" data-tz="eu" data-eng="contract fulltime">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1770058443069-e384cd001e9b?auto=format&fit=crop&crop=faces&w=300&h=400&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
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
                Senior React.js Engineer, Accessibility
              </h3>
              <small>
                Cluj-Napoca, Romania · 7 years · CET hours
              </small>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  GraphQL
                </span>
                <span>
                  WCAG 2.2
                </span>
                <span>
                  Playwright
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $34–40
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
          <article className="talent-card dc-bcard" data-type="frontend" data-level="Mid-level" data-country="philippines" data-tz="apac us" data-eng="contract parttime">
            <div className="dc-b-ph">
              <img src={asset("/assets/d2742940.jpg")} alt="Sample candidate photo" loading="lazy" decoding="async" />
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
                React.js + React Native Developer
              </h3>
              <small>
                Manila, Philippines · 5 years · US hours
              </small>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  React Native
                </span>
                <span>
                  Expo
                </span>
                <span>
                  TypeScript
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
          <article className="talent-card dc-bcard" data-type="fullstack dashboards" data-level="Lead" data-country="kenya" data-tz="eu" data-eng="fulltime">
            <div className="dc-b-ph">
              <img src={asset("/assets/34cb0a12.jpg")} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Njeri O.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Full-Stack, React.js + Django
              </h3>
              <small>
                Nairobi, Kenya · 9 years · CET hours
              </small>
              <div className="skill-tags">
                <span>
                  React.js
                </span>
                <span>
                  Python
                </span>
                <span>
                  Django
                </span>
                <span>
                  D3.js
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    $42–48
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
              Find your exact match.
            </h3>
            <p>
              Filter by stack, seniority, rate and working hours.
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
            Book a call
          </a>
          {" and Lens AI will search the full network."}
        </div>
        {" "}
        <p className="rbh-note" style={{ marginTop: "22px" }}>
          {"Building iOS and Android apps? That's React Native, a separate skill set. "}
          <a href="#">
            Hire React Native developers
          </a>
        </p>
        {" "}
      </div>
      {" "}
    </section>
  );
}
