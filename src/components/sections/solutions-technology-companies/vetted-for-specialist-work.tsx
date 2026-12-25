export default function VettedForSpecialistWorkSection() {
  return (
    <section className="content-section ts-caps">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Vetted for "}
              <span className="muted-word">
                specialist work.
              </span>
            </h2>
          </div>
          <p>
            Engineers are screened on the specialist problems technology companies hire for.
          </p>
        </div>
        {" "}
        <div className="ts-cap-grid">
          {" "}
          <div className="ts-cap">
            <i>
              AI
            </i>
            <div>
              <b>
                AI in production
              </b>
              <p>
                LLM features with evaluation, guardrails and cost control.
              </p>
              <small>
                OpenAI · Anthropic · RAG · evals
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
                Platform engineering
              </b>
              <p>
                Golden paths, CI/CD and self-service infrastructure.
              </p>
              <small>
                Kubernetes · Backstage · Terraform
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              SE
            </i>
            <div>
              <b>
                Security engineering
              </b>
              <p>
                AppSec, cloud security and secure SDLC.
              </p>
              <small>
                SAST/DAST · IAM · threat modelling
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              DA
            </i>
            <div>
              <b>
                Data engineering
              </b>
              <p>
                Reliable pipelines and analytics for products and teams.
              </p>
              <small>
                Spark · dbt · Kafka
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              PF
            </i>
            <div>
              <b>
                {"Performance & scale"}
              </b>
              <p>
                Profiling and scaling systems under real load.
              </p>
              <small>
                Profiling · caching · load tests
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              MD
            </i>
            <div>
              <b>
                Modern stacks
              </b>
              <p>
                Senior engineers on modern languages and frameworks.
              </p>
              <small>
                Go · Rust · TypeScript · Kotlin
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
