/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function FintechTeamsThatShippedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Fintech teams that shipped "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Payments engineering team" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Payments · Scale
              </span>
              <h3>
                Instant payouts live in 10 weeks
              </h3>
              <p>
                Two payments engineers and a security engineer added real-time payouts with full reconciliation.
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
                    Payout time
                  </dt>
                  <dd>
                    Seconds
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Risk team reviewing a model" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Lending · Risk
              </span>
              <h3>
                Fraud losses down in one quarter
              </h3>
              <p>
                A data squad rebuilt fraud scoring on streaming data with explainable rules.
              </p>
              <dl>
                <div>
                  <dt>
                    Fraud losses
                  </dt>
                  <dd>
                    −41%
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −66%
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
                Neobank · Modernise
              </span>
              <h3>
                Core migration without downtime
              </h3>
              <p>
                A dedicated team moved accounts to a new core while the product team kept shipping.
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
                    Release speed
                  </dt>
                  <dd>
                    2×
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
