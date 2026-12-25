/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function LogisticsTeamsThatMovedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Logistics teams that moved "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Logistics engineering team" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                3PL · Visibility
              </span>
              <h3>
                Live tracking across 30 carriers
              </h3>
              <p>
                Integration and backend engineers unified carrier events into one tracking platform.
              </p>
              <dl>
                <div>
                  <dt>
                    Team
                  </dt>
                  <dd>
                    6 people
                  </dd>
                </div>
                <div>
                  <dt>
                    Carriers
                  </dt>
                  <dd>
                    30
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Team reviewing route maps" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Last-mile · Optimisation
              </span>
              <h3>
                Fewer miles per delivery
              </h3>
              <p>
                Optimisation engineers rebuilt routing for same-day delivery.
              </p>
              <dl>
                <div>
                  <dt>
                    Miles per stop
                  </dt>
                  <dd>
                    −17%
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −62%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Engineers planning a migration" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Freight · TMS
              </span>
              <h3>
                TMS rebuilt without downtime
              </h3>
              <p>
                A dedicated team moved planning and settlement to new services.
              </p>
              <dl>
                <div>
                  <dt>
                    Downtime
                  </dt>
                  <dd>
                    0 min
                  </dd>
                </div>
                <div>
                  <dt>
                    Manual work
                  </dt>
                  <dd>
                    −70%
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
