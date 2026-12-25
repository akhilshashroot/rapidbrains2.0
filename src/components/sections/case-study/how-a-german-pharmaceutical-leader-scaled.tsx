/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function HowAGermanPharmaceuticalLeaderScaledSection() {
  return (
    <section className="d-hero ih">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={href("/")}>
            Home
          </a>
          {" / "}
          <a href={href("/insights/")}>
            Insights
          </a>
          {" / "}
          <a href={href("/insights/#case-studies")}>
            Case Studies
          </a>
          {" / "}
          <b>
            Pharmaceuticals
          </b>
        </nav>
        <div className="d-top">
          <div>
            <div className="chipline">
              <span>
                {"Pharmaceuticals & Life Sciences"}
              </span>
              <span>
                Germany
              </span>
              <span>
                Enterprise
              </span>
            </div>
            <h1>
              How a German pharmaceutical leader scaled production AI, data and MLOps engineering
            </h1>
            <p className="lede">
              {"Moving enterprise AI from isolated R&D prototypes to compliant production workloads with pre-vetted engineers across Python/PyTorch, RAG pipelines, Databricks/Airflow, Kubernetes and EU-sovereign cloud."}
            </p>
          </div>
          <figure className="d-img">
            <img src={"https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1400&q=80"} alt="Pharmaceutical laboratory with automated equipment" fetchPriority="high" decoding="async" />
          </figure>
        </div>
        <div className="facts">
          <div>
            <small>
              Client
            </small>
            <b>
              Germany-based global pharmaceutical enterprise
            </b>
          </div>
          <div>
            <small>
              Engagement
            </small>
            <b>
              {"On-demand multi-disciplinary AI & data engineering"}
            </b>
          </div>
          <div>
            <small>
              Focus areas
            </small>
            <b>
              Production AI/ML, data pipelines, MLOps, cloud APIs, governance
            </b>
          </div>
          <div>
            <small>
              Service
            </small>
            <b>
              <span className="ph">
                [Hire on Demand / Dedicated Teams]
              </span>
            </b>
          </div>
        </div>
      </div>
    </section>
  );
}
