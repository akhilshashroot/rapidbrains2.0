/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function TechnologyTeamsThatShippedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Technology teams that shipped "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="AI engineers at work" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Developer tools · AI
              </span>
              <h3>
                LLM feature from beta to GA
              </h3>
              <p>
                Two AI engineers and an MLOps engineer added evaluation and cost limits.
              </p>
              <dl>
                <div>
                  <dt>
                    To GA
                  </dt>
                  <dd>
                    8 wks
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost per request
                  </dt>
                  <dd>
                    −45%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Platform team reviewing a design" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Data platform · DevEx
              </span>
              <h3>
                Golden paths for 40 engineers
              </h3>
              <p>
                A platform team built self-service environments.
              </p>
              <dl>
                <div>
                  <dt>
                    Setup time
                  </dt>
                  <dd>
                    Days → minutes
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
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Engineers reviewing security findings" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Security software · AppSec
              </span>
              <h3>
                Release passed its pen test
              </h3>
              <p>
                Security engineers fixed findings and added SAST to CI.
              </p>
              <dl>
                <div>
                  <dt>
                    Critical findings
                  </dt>
                  <dd>
                    0
                  </dd>
                </div>
                <div>
                  <dt>
                    Pipeline checks
                  </dt>
                  <dd>
                    +6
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
