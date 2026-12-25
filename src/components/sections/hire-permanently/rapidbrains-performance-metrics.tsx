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
                ONE-TIME FEE
              </span>
              <span className="rb-perf-idx">
                01
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="9">
                9
              </span>
              <small>
                %
              </small>
            </div>
            <div className="rb-perf-label">
              Of annual gross base salary
            </div>
            <div className="rb-perf-desc">
              Agencies typically charge 15–25%
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(211,174,255,.36)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                AS FAST AS
              </span>
              <span className="rb-perf-idx">
                02
              </span>
            </div>
            <div className="rb-perf-num">
              <span data-count="3">
                3
              </span>
              <small>
                days
              </small>
            </div>
            <div className="rb-perf-label">
              To a shortlist
            </div>
            <div className="rb-perf-desc">
              Pre-vetted, interview-ready candidates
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
              <span data-count="95">
                95
              </span>
              <small>
                %
              </small>
            </div>
            <div className="rb-perf-label">
              Retention rate
            </div>
            <div className="rb-perf-desc">
              Hires that stay past their first year
            </div>
          </article>
          {" "}
          <article className="rb-perf-card" style={{ "--tint": "rgba(255,197,163,.42)" } as CSSProperties}>
            <div className="rb-perf-top">
              <span>
                UPFRONT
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
              Retainer
            </div>
            <div className="rb-perf-desc">
              You pay only when your hire starts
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
