/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function SaasTeamsThatShippedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"SaaS teams that shipped "}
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
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="SaaS engineering team" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                B2B SaaS · Scale
              </span>
              <h3>
                Enterprise SSO and audit logs in one quarter
              </h3>
              <p>
                A backend squad and a security engineer unblocked three enterprise deals waiting on SAML and SCIM.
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
                    Deals unblocked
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
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Product team reviewing AI feature" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Analytics SaaS · AI
              </span>
              <h3>
                AI copilot from prototype to production
              </h3>
              <p>
                Two AI engineers and an MLOps engineer shipped a copilot with evaluation and per-tenant cost limits.
              </p>
              <dl>
                <div>
                  <dt>
                    To production
                  </dt>
                  <dd>
                    10 wks
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −68%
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
                HR tech · Modernise
              </span>
              <h3>
                Monolith to services, without a freeze
              </h3>
              <p>
                A dedicated team moved billing and reporting to services on AWS while the core team kept shipping.
              </p>
              <dl>
                <div>
                  <dt>
                    Uptime
                  </dt>
                  <dd>
                    99.95%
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
