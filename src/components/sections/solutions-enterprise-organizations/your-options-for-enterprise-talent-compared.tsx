import type { CSSProperties } from "react";

export default function YourOptionsForEnterpriseTalentComparedSection() {
  return (
    <section className="hod-block content-section sf-compare">
      {" "}
      <div className="wrap">
        {" "}
        <h2 className="sf-h2">
          {"Your options for enterprise talent, "}
          <span className="muted-word">
            compared.
          </span>
        </h2>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Enterprise talent options compared" style={{ "--n": "3", "--r": "6" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  Large IT services firms
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Multiple staffing vendors
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Hiring in-house only
                </span>
              </div>
              <div className="cmp-head cmp-rb">
                <span className="cmp-name">
                  RapidBrains
                </span>
              </div>
              {" "}
              <div className="cmp-label">
                Time to first engineer
              </div>
              <div className="cmp-cell">
                4–8 weeks
              </div>
              <div className="cmp-cell">
                2–4 weeks
              </div>
              <div className="cmp-cell">
                3–6 months
              </div>
              <div className="cmp-cell cmp-rb">
                24 hours
              </div>
              {" "}
              <div className="cmp-label">
                Contract, team and permanent
              </div>
              <div className="cmp-cell">
                Teams only
              </div>
              <div className="cmp-cell">
                Split across vendors
              </div>
              <div className="cmp-cell">
                Permanent only
              </div>
              <div className="cmp-cell cmp-rb">
                All three, one partner
              </div>
              {" "}
              <div className="cmp-label">
                Global employment
              </div>
              <div className="cmp-cell">
                Their offices
              </div>
              <div className="cmp-cell">
                Varies by vendor
              </div>
              <div className="cmp-cell">
                Where you have entities
              </div>
              <div className="cmp-cell cmp-rb">
                85+ countries, no entity
              </div>
              {" "}
              <div className="cmp-label">
                Reporting
              </div>
              <div className="cmp-cell">
                Per SOW
              </div>
              <div className="cmp-cell">
                Fragmented
              </div>
              <div className="cmp-cell">
                Internal
              </div>
              <div className="cmp-cell cmp-rb">
                Consolidated, monthly
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Scale up or down
              </div>
              <div className="cmp-cell cmp-last">
                Change requests
              </div>
              <div className="cmp-cell cmp-last">
                Per vendor
              </div>
              <div className="cmp-cell cmp-last">
                Slow and costly
              </div>
              <div className="cmp-cell cmp-rb cmp-last">
                Any month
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
