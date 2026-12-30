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
              Engineers with recent work in regulated and domain-heavy sectors, open to new engagements this week. Filter by availability, seniority, region and engagement type.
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
          <article className="talent-card dc-bcard" data-search="senior senior fintech backend engineer java psd2 apis kafka pci dss" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1737574994780-e31827afaed7?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Aditya B.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Fintech Backend Engineer
              </h3>
              <small>
                Mumbai, India · 8 years
              </small>
              <div className="skill-tags">
                <span>
                  Java
                </span>
                <span>
                  PSD2 APIs
                </span>
                <span>
                  Kafka
                </span>
                <span>
                  PCI DSS
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $25–32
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
          <article className="talent-card dc-bcard" data-search="lead lead healthcare data engineer hl7 fhir python azure gdpr" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1739785248579-cd43cdaac06b?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Lakshmi N.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Healthcare Data Engineer
              </h3>
              <small>
                Chennai, India · 10 years
              </small>
              <div className="skill-tags">
                <span>
                  HL7 FHIR
                </span>
                <span>
                  Python
                </span>
                <span>
                  Azure
                </span>
                <span>
                  GDPR
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $30–38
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
          <article className="talent-card dc-bcard" data-search="mid-level e-commerce engineer shopify react headless commerce" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1730458001174-37727302f4a1?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Suresh G.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                E-commerce Engineer
              </h3>
              <small>
                Kochi, India · 5 years
              </small>
              <div className="skill-tags">
                <span>
                  Shopify
                </span>
                <span>
                  React
                </span>
                <span>
                  Headless commerce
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
          <article className="talent-card dc-bcard" data-search="senior senior automotive software engineer c++ autosar iso 26262" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Pooja M.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior Automotive Software Engineer
              </h3>
              <small>
                Pune, India · 8 years
              </small>
              <div className="skill-tags">
                <span>
                  C++
                </span>
                <span>
                  AUTOSAR
                </span>
                <span>
                  ISO 26262
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $27–34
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
          <article className="talent-card dc-bcard" data-search="mid-level logistics software engineer .net edi route optimisation" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1770058428099-f2d64ab34006?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Michał Z.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Logistics Software Engineer
              </h3>
              <small>
                Poznań, Poland · 5 years
              </small>
              <div className="skill-tags">
                <span>
                  .NET
                </span>
                <span>
                  EDI
                </span>
                <span>
                  Route optimisation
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
          <article className="talent-card dc-bcard" data-search="lead lead energy platform engineer iot time series azure nis2" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Rafael T.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Energy Platform Engineer
              </h3>
              <small>
                Porto, Portugal · 11 years
              </small>
              <div className="skill-tags">
                <span>
                  IoT
                </span>
                <span>
                  Time series
                </span>
                <span>
                  Azure
                </span>
                <span>
                  NIS2
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $33–41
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
              Hire for your sector.
            </h3>
            <p>
              Combine industry with technology, seniority and rate.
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
