export default function VettedForHowSaasIsBuiltSection() {
  return (
    <section className="content-section ts-caps">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Vetted for how "}
              <span className="muted-word">
                SaaS is built.
              </span>
            </h2>
          </div>
          <p>
            Beyond the language test: engineers are screened on the problems SaaS teams actually face.
          </p>
        </div>
        {" "}
        <div className="ts-cap-grid">
          {" "}
          <div className="ts-cap">
            <i>
              MT
            </i>
            <div>
              <b>
                Multi-tenant architecture
              </b>
              <p>
                Tenant isolation, data partitioning and noisy-neighbour control.
              </p>
              <small>
                Postgres RLS · schema-per-tenant · sharding
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              $
            </i>
            <div>
              <b>
                {"Billing & subscriptions"}
              </b>
              <p>
                Plans, usage metering, trials, dunning and revenue reporting.
              </p>
              <small>
                Stripe · Chargebee · Paddle
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              ID
            </i>
            <div>
              <b>
                {"Identity & access"}
              </b>
              <p>
                SSO, SCIM provisioning and role-based access for enterprise buyers.
              </p>
              <small>
                SAML · OIDC · Auth0 · Okta
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              OB
            </i>
            <div>
              <b>
                {"Reliability & observability"}
              </b>
              <p>
                SLOs, alerting and incident response that protect your uptime promise.
              </p>
              <small>
                Datadog · Grafana · OpenTelemetry
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              AI
            </i>
            <div>
              <b>
                AI in the product
              </b>
              <p>
                Copilots, RAG search and agents, with evaluation and cost limits.
              </p>
              <small>
                OpenAI · Anthropic · pgvector · LangGraph
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              PL
            </i>
            <div>
              <b>
                Product-led growth
              </b>
              <p>
                Onboarding, in-app analytics and experiments that lift activation.
              </p>
              <small>
                Segment · Amplitude · feature flags
              </small>
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
