/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function AutomotiveTeamsThatDeliveredFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Automotive teams that delivered "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Embedded engineering team" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Tier 1 · Embedded
              </span>
              <h3>
                AUTOSAR stack integrated ahead of SOP
              </h3>
              <p>
                Three embedded engineers and a safety engineer closed integration gaps before start of production.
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
                    SOP
                  </dt>
                  <dd>
                    On time
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Engineers reviewing perception output" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Mobility · ADAS
              </span>
              <h3>
                Perception features in one release cycle
              </h3>
              <p>
                A perception squad shipped lane and object detection updates with full SIL coverage.
              </p>
              <dl>
                <div>
                  <dt>
                    Release cycle
                  </dt>
                  <dd>
                    1
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −58%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Team planning an OTA rollout" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                EV maker · Connected
              </span>
              <h3>
                OTA updates for 40,000 vehicles
              </h3>
              <p>
                A dedicated team built secure OTA delivery with staged rollouts.
              </p>
              <dl>
                <div>
                  <dt>
                    Vehicles
                  </dt>
                  <dd>
                    40k
                  </dd>
                </div>
                <div>
                  <dt>
                    Failed updates
                  </dt>
                  <dd>
                    {"<0.1%"}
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
