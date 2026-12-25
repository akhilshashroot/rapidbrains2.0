/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function PortfoliosThatMovedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Portfolios that moved "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Investment team reviewing a report" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Growth equity · Diligence
              </span>
              <h3>
                Diligence findings in 10 days
              </h3>
              <p>
                A diligence lead and security engineer assessed code and team before signing.
              </p>
              <dl>
                <div>
                  <dt>
                    Turnaround
                  </dt>
                  <dd>
                    10 days
                  </dd>
                </div>
                <div>
                  <dt>
                    Risks found
                  </dt>
                  <dd>
                    7
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Leadership team planning" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                PE buyout · 100 days
              </span>
              <h3>
                Interim CTO from week one
              </h3>
              <p>
                A fractional CTO and a small team stabilised the platform after close.
              </p>
              <dl>
                <div>
                  <dt>
                    Incidents
                  </dt>
                  <dd>
                    −70%
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −55%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Team collaborating" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                VC portfolio · Scale
              </span>
              <h3>
                Four companies, one partner
              </h3>
              <p>
                Portfolio companies hired engineers on shared terms and reporting.
              </p>
              <dl>
                <div>
                  <dt>
                    Companies
                  </dt>
                  <dd>
                    4
                  </dd>
                </div>
                <div>
                  <dt>
                    Engineers
                  </dt>
                  <dd>
                    23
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
