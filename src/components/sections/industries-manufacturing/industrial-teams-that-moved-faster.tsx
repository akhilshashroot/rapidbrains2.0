/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function IndustrialTeamsThatMovedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Industrial teams that moved "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Engineers on a factory floor" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Discrete manufacturing · IIoT
              </span>
              <h3>
                Three plants connected in one quarter
              </h3>
              <p>
                IIoT engineers built an OPC UA and MQTT layer feeding a unified namespace.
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
                    Plants
                  </dt>
                  <dd>
                    3
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Team reviewing inspection results" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Packaging · Quality
              </span>
              <h3>
                Defect escapes cut with vision AI
              </h3>
              <p>
                Computer vision engineers deployed edge inspection on two lines.
              </p>
              <dl>
                <div>
                  <dt>
                    Defect escapes
                  </dt>
                  <dd>
                    −52%
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −61%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Team planning an integration" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Process industry · MES
              </span>
              <h3>
                MES–SAP integration live
              </h3>
              <p>
                A dedicated team connected MES and SAP for real-time orders and genealogy.
              </p>
              <dl>
                <div>
                  <dt>
                    Manual entries
                  </dt>
                  <dd>
                    −80%
                  </dd>
                </div>
                <div>
                  <dt>
                    Go-live
                  </dt>
                  <dd>
                    On plan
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
