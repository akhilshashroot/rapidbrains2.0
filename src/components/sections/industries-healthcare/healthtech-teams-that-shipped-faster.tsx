/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function HealthtechTeamsThatShippedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Healthtech teams that shipped "}
              <span className="muted-word">
                faster.
              </span>
            </h2>
          </div>
          <p>
            Illustrative stories for this preview; replace with approved client stories.
          </p>
        </div>
        {" "}
        <div className="sf-story-grid">
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Healthtech engineering team" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Digital health · Integrate
              </span>
              <h3>
                FHIR integrations with four hospital groups
              </h3>
              <p>
                Two interoperability engineers built FHIR and HL7 interfaces that unlocked new hospital contracts.
              </p>
              <dl>
                <div>
                  <dt>
                    Team
                  </dt>
                  <dd>
                    4 people
                  </dd>
                </div>
                <div>
                  <dt>
                    New sites
                  </dt>
                  <dd>
                    4
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Product team reviewing an app" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Telehealth · Launch
              </span>
              <h3>
                Patient app live in 12 weeks
              </h3>
              <p>
                A dedicated team shipped booking, video visits and secure messaging on iOS and Android.
              </p>
              <dl>
                <div>
                  <dt>
                    To launch
                  </dt>
                  <dd>
                    12 wks
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −64%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Engineers reviewing test evidence" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                MedTech · Regulated
              </span>
              <h3>
                Validation backlog cleared
              </h3>
              <p>
                Validation engineers rebuilt test traceability ahead of an audit.
              </p>
              <dl>
                <div>
                  <dt>
                    Audit findings
                  </dt>
                  <dd>
                    0 major
                  </dd>
                </div>
                <div>
                  <dt>
                    Test coverage
                  </dt>
                  <dd>
                    3×
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
