/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function EnergyTeamsThatMovedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Energy teams that moved "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Grid software team" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Distribution utility · Grid
              </span>
              <h3>
                DER integration for 12,000 sites
              </h3>
              <p>
                Grid software engineers integrated rooftop solar and batteries into DERMS.
              </p>
              <dl>
                <div>
                  <dt>
                    Team
                  </dt>
                  <dd>
                    5 people
                  </dd>
                </div>
                <div>
                  <dt>
                    DER sites
                  </dt>
                  <dd>
                    12k
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Team reviewing forecasts" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Energy retailer · Forecasting
              </span>
              <h3>
                Better forecasts, lower imbalance costs
              </h3>
              <p>
                Forecasting scientists rebuilt day-ahead load models with weather data.
              </p>
              <dl>
                <div>
                  <dt>
                    Forecast error
                  </dt>
                  <dd>
                    −23%
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −59%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Engineers planning a launch" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                EV charging · Apps
              </span>
              <h3>
                Charging app live in 10 weeks
              </h3>
              <p>
                A dedicated team shipped an OCPP back end and driver app.
              </p>
              <dl>
                <div>
                  <dt>
                    To launch
                  </dt>
                  <dd>
                    10 wks
                  </dd>
                </div>
                <div>
                  <dt>
                    Chargers
                  </dt>
                  <dd>
                    2,500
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
