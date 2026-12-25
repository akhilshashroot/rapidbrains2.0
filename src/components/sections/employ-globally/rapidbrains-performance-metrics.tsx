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
                FLAT FEE
              </span>
              <span className="rb-perf-idx">
                01
              </span>
            </div>
            <div className="rb-perf-num">
              $
              <span data-count="199">
                199
              </span>
              <small>
                /mo
              </small>
            </div>
            <div className="rb-perf-label">
              Per employee
            </div>
            <div className="rb-perf-desc">
              One price, whatever the salary
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(211,174,255,.36)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                COVERAGE
              </span>
              <span className="rb-perf-idx">
                02
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="85">
                85
              </span>
              <small>
                +
              </small>
            </div>
            <div className="rb-perf-label">
              Countries
            </div>
            <div className="rb-perf-desc">
              Local contracts and payroll
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(157,202,255,.38)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                AS FAST AS
              </span>
              <span className="rb-perf-idx">
                03
              </span>
            </div>
            <div className="rb-perf-num">
              <span>
                5–10
              </span>
              <small>
                days
              </small>
            </div>
            <div className="rb-perf-label">
              To onboard
            </div>
            <div className="rb-perf-desc">
              From request to signed contract
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(255,197,163,.42)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                DEPOSIT
              </span>
              <span className="rb-perf-idx">
                04
              </span>
            </div>
            <div className="rb-perf-num">
              $
              <span data-count="0">
                0
              </span>
              {" "}
              <small />
            </div>
            <div className="rb-perf-label">
              Upfront
            </div>
            <div className="rb-perf-desc">
              No setup or onboarding fee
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
