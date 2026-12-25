/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function EnterprisesThatMovedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Enterprises that moved "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Enterprise engineering team" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Insurance · Modernise
              </span>
              <h3>
                40 applications moved to the cloud
              </h3>
              <p>
                Dedicated teams migrated legacy apps while the business ran as usual.
              </p>
              <dl>
                <div>
                  <dt>
                    Apps
                  </dt>
                  <dd>
                    40
                  </dd>
                </div>
                <div>
                  <dt>
                    Run cost
                  </dt>
                  <dd>
                    −35%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Team reviewing a programme plan" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Manufacturing group · ERP
              </span>
              <h3>
                SAP integration on schedule
              </h3>
              <p>
                ERP and integration engineers joined the programme within weeks.
              </p>
              <dl>
                <div>
                  <dt>
                    Go-live
                  </dt>
                  <dd>
                    On plan
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −52%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Distributed team collaborating" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Retail group · Global team
              </span>
              <h3>
                An engineering hub without entities
              </h3>
              <p>
                A 30-person team across three countries, employed through our EOR.
              </p>
              <dl>
                <div>
                  <dt>
                    People
                  </dt>
                  <dd>
                    30
                  </dd>
                </div>
                <div>
                  <dt>
                    Entities opened
                  </dt>
                  <dd>
                    0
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
