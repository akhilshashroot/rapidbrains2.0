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
                UP TO
              </span>
              <span className="rb-perf-idx">
                01
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="80">
                80
              </span>
              <small>
                %
              </small>
            </div>
            <div className="rb-perf-label">
              Time Saving
            </div>
            <div className="rb-perf-desc">
              Reduce time spent sourcing and screening
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(211,174,255,.36)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                UP TO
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
              Retention Rate
            </div>
            <div className="rb-perf-desc">
              Build stable, long-term talent relationships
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
              Cost Savings
            </div>
            <div className="rb-perf-desc">
              Improve value across your hiring spend
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(255,197,163,.42)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                AS FAST AS
              </span>
              <span className="rb-perf-idx">
                04
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="24">
                24
              </span>
              {" "}
              <small>
                hrs
              </small>
            </div>
            <div className="rb-perf-label">
              Talent Onboarded
            </div>
            <div className="rb-perf-desc">
              From your brief to your new hire at work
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
