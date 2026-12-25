import type { CSSProperties } from "react";

export default function YourOptionsForPortfolioTalentComparedSection() {
  return (
    <section className="hod-block content-section sf-compare">
      {" "}
      <div className="wrap">
        {" "}
        <h2 className="sf-h2">
          {"Your options for portfolio talent, "}
          <span className="muted-word">
            compared.
          </span>
        </h2>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Portfolio talent options compared" style={{ "--n": "3", "--r": "6" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  Executive search firms
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Consultancies
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Each company hires alone
                </span>
              </div>
              <div className="cmp-head cmp-rb">
                <span className="cmp-name">
                  RapidBrains
                </span>
              </div>
              {" "}
              <div className="cmp-label">
                Time to first hire
              </div>
              <div className="cmp-cell">
                2–4 months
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
                Covers diligence and delivery
              </div>
              <div className="cmp-cell">
                No
              </div>
              <div className="cmp-cell">
                Diligence only
              </div>
              <div className="cmp-cell">
                No
              </div>
              <div className="cmp-cell cmp-rb">
                Both, one partner
              </div>
              {" "}
              <div className="cmp-label">
                Cost
              </div>
              <div className="cmp-cell">
                25–35% of salary
              </div>
              <div className="cmp-cell">
                Premium day rates
              </div>
              <div className="cmp-cell">
                Agency fees per hire
              </div>
              <div className="cmp-cell cmp-rb">
                Flat rates, zero hiring fee
              </div>
              {" "}
              <div className="cmp-label">
                Portfolio-wide terms
              </div>
              <div className="cmp-cell">
                Per search
              </div>
              <div className="cmp-cell">
                Per project
              </div>
              <div className="cmp-cell">
                No
              </div>
              <div className="cmp-cell cmp-rb">
                One agreement for all companies
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Scale up or down
              </div>
              <div className="cmp-cell cmp-last">
                No
              </div>
              <div className="cmp-cell cmp-last">
                New statement of work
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
