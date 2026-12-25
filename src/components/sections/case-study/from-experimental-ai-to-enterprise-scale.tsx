export default function FromExperimentalAiToEnterpriseScaleSection() {
  return (
    <section style={{ paddingTop: "0" }}>
      <div className="wrap body">
        <nav className="toc" aria-label="On this page">
          <p>
            On this page
          </p>
          <a href="#ov" className="on">
            Overview
          </a>
          <a href="#ch">
            The challenge
          </a>
          <a href="#rk">
            Key risks
          </a>
          <a href="#so">
            The solution
          </a>
          <a href="#vt">
            Vetting protocol
          </a>
          <a href="#im">
            Business impact
          </a>
          <a href="#st">
            Tech stack
          </a>
          <a className="btn" href="#callback">
            Book a Call
          </a>
        </nav>
        <div className="art">
          <section id="ov">
            <span className="eb">
              <i />
              Overview
            </span>
            <h2>
              {"From experimental AI "}
              <span>
                to enterprise scale.
              </span>
            </h2>
            <p>
              {"As AI became central to R&D, regulatory documentation and commercial analytics, the company needed to move several initiatives from proof of concept into scalable enterprise applications."}
            </p>
            <p>
              {"Germany's tight AI talent market, long enterprise recruiting cycles and three-month statutory notice periods ("}
              <em>
                Kündigungsfrist
              </em>
              ) created a bottleneck. The company partnered with RapidBrains to deploy pre-vetted AI, data and cloud engineers into its product squads.
            </p>
          </section>
          <section id="ch">
            <span className="eb">
              <i />
              The challenge
            </span>
            <h2>
              {"Productionising AI "}
              <span>
                in a regulated enterprise.
              </span>
            </h2>
            <div className="nums">
              <div>
                <i>
                  01
                </i>
                <div>
                  <h4>
                    The last-mile MLOps gap
                  </h4>
                  <p>
                    Data scientists could build models, but no one could harden PyTorch workflows, build RAG pipelines and run MLflow on Kubernetes.
                  </p>
                </div>
              </div>
              <div>
                <i>
                  02
                </i>
                <div>
                  <h4>
                    Fragmented data and backend integration
                  </h4>
                  <p>
                    AI stalled without automated ingestion from siloed clinical, manufacturing and operational systems.
                  </p>
                </div>
              </div>
              <div>
                <i>
                  03
                </i>
                <div>
                  <h4>
                    Talent scarcity and notice-period lock-in
                  </h4>
                  <p>
                    3–4 month searches plus a three-month notice period delayed deployments by up to two quarters.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section id="rk">
            <span className="eb">
              <i />
              Key risks
            </span>
            <h2>
              {"Risks generic staffing "}
              <span>
                could not cover.
              </span>
            </h2>
            <div className="risks">
              <div>
                <small>
                  Regulatory
                </small>
                <h4>
                  {"EU AI Act & GxP traceability"}
                </h4>
                <p>
                  AI workflows needed auditability, human oversight and reproducible outputs.
                </p>
              </div>
              <div>
                <small>
                  Data
                </small>
                <h4>
                  {"Data sovereignty & IP (GDPR)"}
                </h4>
                <p>
                  {"Proprietary R&D data could not leak to external APIs or leave EU regions."}
                </p>
              </div>
              <div>
                <small>
                  Legal
                </small>
                <h4>
                  Misclassification (Scheinselbstständigkeit)
                </h4>
                <p>
                  Direct freelancers carried legal exposure and unclear IP assignment.
                </p>
              </div>
              <div>
                <small>
                  Technical
                </small>
                <h4>
                  {"PoC purgatory & hallucination"}
                </h4>
                <p>
                  Notebooks could not scale and ungrounded LLM outputs were unacceptable.
                </p>
              </div>
            </div>
          </section>
          <section id="so">
            <span className="eb">
              <i />
              The solution
            </span>
            <h2>
              {"Specialists mapped "}
              <span>
                to four pillars.
              </span>
            </h2>
            <div className="pillars-panel">
              <div className="pillars">
                <div>
                  <em>
                    01
                  </em>
                  <h4>
                    {"Production AI/ML & auditable RAG"}
                  </h4>
                  <p>
                    Grounded, citation-backed AI apps with verifiable audit trails.
                  </p>
                  <div className="tags">
                    <span>
                      PyTorch
                    </span>
                    <span>
                      LangChain
                    </span>
                    <span>
                      pgvector
                    </span>
                  </div>
                </div>
                <div>
                  <em>
                    02
                  </em>
                  <h4>
                    {"Data engineering & orchestration"}
                  </h4>
                  <p>
                    Automated ETL/ELT with data-quality gates inside EU storage.
                  </p>
                  <div className="tags">
                    <span>
                      Airflow
                    </span>
                    <span>
                      Spark
                    </span>
                    <span>
                      Databricks
                    </span>
                  </div>
                </div>
                <div>
                  <em>
                    03
                  </em>
                  <h4>
                    {"Backend & enterprise APIs"}
                  </h4>
                  <p>
                    Low-latency microservices on existing identity providers.
                  </p>
                  <div className="tags">
                    <span>
                      FastAPI
                    </span>
                    <span>
                      Docker
                    </span>
                    <span>
                      Entra ID
                    </span>
                  </div>
                </div>
                <div>
                  <em>
                    04
                  </em>
                  <h4>
                    {"MLOps & compliant infrastructure"}
                  </h4>
                  <p>
                    Model versioning, drift monitoring, RBAC and audit logging.
                  </p>
                  <div className="tags">
                    <span>
                      Kubernetes
                    </span>
                    <span>
                      Terraform
                    </span>
                    <span>
                      MLflow
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="vt">
            <span className="eb">
              <i />
              Vetting protocol
            </span>
            <h2>
              {"Four-stage screening "}
              <span>
                and onboarding.
              </span>
            </h2>
            <div className="steps">
              <div>
                <h4>
                  Stack-intersection screening
                </h4>
                <p>
                  Only engineers who shipped production Python + Kubernetes + ML systems.
                </p>
              </div>
              <div>
                <h4>
                  {"Security & governance audit"}
                </h4>
                <p>
                  GDPR boundaries, secrets, RBAC and CI/CD validation.
                </p>
              </div>
              <div>
                <h4>
                  {"CET overlap & English"}
                </h4>
                <p>
                  Daily overlap with German product and data leads.
                </p>
              </div>
              <div>
                <h4>
                  Compliant onboarding
                </h4>
                <p>
                  Into Azure DevOps, Jira and Teams within days.
                </p>
              </div>
            </div>
          </section>
          <section id="im">
            <span className="eb">
              <i />
              Business impact
            </span>
            <h2>
              {"Prototypes into "}
              <span>
                compliant velocity.
              </span>
            </h2>
            <div className="impact">
              <div>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <h4>
                    Bypassed 4–6 month hiring bottlenecks
                  </h4>
                  <p>
                    Production-ready engineers deployed in days, with no notice-period lock-in.
                  </p>
                </div>
              </div>
              <div>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <h4>
                    From PoC to audited production
                  </h4>
                  <p>
                    FastAPI, Kubernetes and MLflow capacity moved models into governed deployment.
                  </p>
                </div>
              </div>
              <div>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <h4>
                    EU data residency and governance
                  </h4>
                  <p>
                    GDPR, RBAC and EU AI Act traceability enforced across pipelines and endpoints.
                  </p>
                </div>
              </div>
              <div>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <h4>
                    Parallel workstreams
                  </h4>
                  <p>
                    Data, models and infrastructure progressed together, not through one platform team.
                  </p>
                </div>
              </div>
            </div>
            <div className="pull" style={{ marginTop: "34px" }}>
              <blockquote>
                AI only creates value when backed by resilient data pipelines, EU-sovereign infrastructure and auditable MLOps.
              </blockquote>
              <cite>
                The takeaway
              </cite>
            </div>
          </section>
          <section id="st">
            <span className="eb">
              <i />
              Tech stack
            </span>
            <h2>
              {"The environment "}
              <span>
                we staffed for.
              </span>
            </h2>
            <div className="stack">
              <div>
                <b>
                  {"AI, ML & LLM"}
                </b>
                <div className="tags">
                  <span>
                    Python
                  </span>
                  <span>
                    PyTorch
                  </span>
                  <span>
                    LangChain / LlamaIndex
                  </span>
                  <span>
                    RAG
                  </span>
                  <span>
                    pgvector / Qdrant
                  </span>
                </div>
              </div>
              <div>
                <b>
                  Data engineering
                </b>
                <div className="tags">
                  <span>
                    Spark
                  </span>
                  <span>
                    Airflow
                  </span>
                  <span>
                    Databricks / Snowflake
                  </span>
                  <span>
                    SQL
                  </span>
                  <span>
                    Parquet
                  </span>
                </div>
              </div>
              <div>
                <b>
                  {"Backend & APIs"}
                </b>
                <div className="tags">
                  <span>
                    FastAPI
                  </span>
                  <span>
                    REST / GraphQL
                  </span>
                  <span>
                    OAuth 2.0 / Entra ID
                  </span>
                </div>
              </div>
              <div>
                <b>
                  {"Cloud & MLOps"}
                </b>
                <div className="tags">
                  <span>
                    Azure / AWS (EU)
                  </span>
                  <span>
                    Docker
                  </span>
                  <span>
                    AKS / EKS
                  </span>
                  <span>
                    MLflow
                  </span>
                  <span>
                    Terraform
                  </span>
                  <span>
                    GitHub Actions
                  </span>
                </div>
              </div>
              <div>
                <b>
                  Governance
                </b>
                <div className="tags">
                  <span>
                    EU AI Act
                  </span>
                  <span>
                    GxP
                  </span>
                  <span>
                    GDPR residency
                  </span>
                  <span>
                    RBAC
                  </span>
                  <span>
                    CI/CD validation
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
