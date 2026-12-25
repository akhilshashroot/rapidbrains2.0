import type { CSSProperties } from "react";

export default function RapidbrainsPerformanceMetricsSection() {
  return (
    <section className="rb-perf" aria-label="RapidBrains performance metrics">
      {" "}
      <div className="wrap">
        {" "}
        <div className="rb-perf-cards">
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(255,169,211,.34)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                AS FAST AS
              </span>
              <span className="rb-perf-idx">
                01
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="2">
                2
              </span>
              <small>
                wks
              </small>
            </div>
            <div className="rb-perf-label">
              Team mobilisation
            </div>
            <div className="rb-perf-desc">
              From initial brief to a dedicated engineering team, in as little as two weeks
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(211,174,255,.36)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                TRACK RECORD
              </span>
              <span className="rb-perf-idx">
                02
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="95">
                95
              </span>
              <small>
                %
              </small>
            </div>
            <div className="rb-perf-label">
              Talent retention
            </div>
            <div className="rb-perf-desc">
              Engineers who stay with their team, so product knowledge stays too
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(157,202,255,.38)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                UP TO
              </span>
              <span className="rb-perf-idx">
                03
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="70">
                70
              </span>
              <small>
                %
              </small>
            </div>
            <div className="rb-perf-label">
              Cost savings
            </div>
            <div className="rb-perf-desc">
              Versus hiring locally. Savings depend on location and team composition
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(255,197,163,.42)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                BILLING
              </span>
              <span className="rb-perf-idx">
                04
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="1">
                1
              </span>
              {" "}
              <small />
            </div>
            <div className="rb-perf-label">
              Consolidated monthly invoice
            </div>
            <div className="rb-perf-desc">
              For the whole team, every month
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
