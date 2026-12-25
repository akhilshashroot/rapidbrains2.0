import type { CSSProperties } from "react";

export default function ComparisonSection() {
  return (
    <section className="content-section" id="comparison">
      {" "}
      <div className="wrap">
        {" "}
        <div className="content-heading">
          <h2>
            Ways to hire React.js developers,
            <br />
            <span className="muted-word">
              side by side.
            </span>
          </h2>
          <p>
            Agencies, freelance platforms and in-house recruiting each solve part of the problem. RapidBrains gives you vetted React.js developers in 24 hours, with employment and payroll handled.
          </p>
        </div>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Ways to hire React.js developers compared" style={{ "--n": "3", "--r": "7" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  Outsourcing agency
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Freelance platform
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  In-house recruiting
                </span>
              </div>
              <div className="cmp-head cmp-rb">
                <span className="cmp-name">
                  RapidBrains
                </span>
              </div>
              {" "}
              <div className="cmp-label">
                Time to first profiles
              </div>
              <div className="cmp-cell">
                1–3 weeks
              </div>
              <div className="cmp-cell">
                Hours, then you screen yourself
              </div>
              <div className="cmp-cell">
                4–8 weeks
              </div>
              <div className="cmp-cell cmp-rb">
                Within 24 hours
              </div>
              {" "}
              <div className="cmp-label">
                React.js vetting
              </div>
              <div className="cmp-cell">
                Agency’s own bench
              </div>
              <div className="cmp-cell">
                Ratings and reviews
              </div>
              <div className="cmp-cell">
                Your own interview loop
              </div>
              <div className="cmp-cell cmp-rb">
                5-stage technical vetting
              </div>
              {" "}
              <div className="cmp-label">
                Team control
              </div>
              <div className="cmp-cell">
                Managed by the vendor
              </div>
              <div className="cmp-cell">
                Task-level only
              </div>
              <div className="cmp-cell">
                Full, but slow to build
              </div>
              <div className="cmp-cell cmp-rb">
                Full, dedicated to you
              </div>
              {" "}
              <div className="cmp-label">
                {"Contracts & payroll"}
              </div>
              <div className="cmp-cell">
                Covered in the contract
              </div>
              <div className="cmp-cell">
                Your responsibility
              </div>
              <div className="cmp-cell">
                Needs a local entity
              </div>
              <div className="cmp-cell cmp-rb">
                Handled in 85+ countries
              </div>
              {" "}
              <div className="cmp-label">
                If it’s not a fit
              </div>
              <div className="cmp-cell">
                Depends on the contract
              </div>
              <div className="cmp-cell">
                Start the search again
              </div>
              <div className="cmp-cell">
                Restart recruiting
              </div>
              <div className="cmp-cell cmp-rb">
                Free replacement
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Cost
              </div>
              <div className="cmp-cell cmp-last">
                2–3x markup
              </div>
              <div className="cmp-cell cmp-last">
                Low rates, high churn
              </div>
              <div className="cmp-cell cmp-last">
                Salary + 15–25% fee
              </div>
              <div className="cmp-cell cmp-rb cmp-last">
                Starts From $25/hr, all-inclusive
              </div>
              {" "}
            </div>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
