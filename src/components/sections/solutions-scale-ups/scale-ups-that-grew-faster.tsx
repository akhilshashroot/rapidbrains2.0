/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function ScaleUpsThatGrewFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Scale-ups that grew "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Product squad at work" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Series B SaaS · Squads
              </span>
              <h3>
                Two new squads in one quarter
              </h3>
              <p>
                Dedicated squads took over billing and integrations while the core team built the roadmap.
              </p>
              <dl>
                <div>
                  <dt>
                    Squads
                  </dt>
                  <dd>
                    2
                  </dd>
                </div>
                <div>
                  <dt>
                    Time to start
                  </dt>
                  <dd>
                    3 wks
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Platform engineers reviewing dashboards" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Marketplace · Platform
              </span>
              <h3>
                Deploys from weekly to daily
              </h3>
              <p>
                A platform team rebuilt CI/CD and observability.
              </p>
              <dl>
                <div>
                  <dt>
                    Deploys
                  </dt>
                  <dd>
                    5×
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −60%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Team planning an expansion" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Fintech · Expansion
              </span>
              <h3>
                Live in Germany in 12 weeks
              </h3>
              <p>
                Engineers localised payments, compliance and the app for a new market.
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
                    New market
                  </dt>
                  <dd>
                    1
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
