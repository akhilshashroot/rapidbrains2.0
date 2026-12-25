import type { CSSProperties } from "react";

export default function YourOptionsForSpecialistCapacityComparedSection() {
  return (
    <section className="hod-block content-section sf-compare">
      {" "}
      <div className="wrap">
        {" "}
        <h2 className="sf-h2">
          {"Your options for specialist capacity, "}
          <span className="muted-word">
            compared.
          </span>
        </h2>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Specialist capacity options compared" style={{ "--n": "3", "--r": "6" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  Freelance platforms
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Consultancies
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Hiring in-house
                </span>
              </div>
              <div className="cmp-head cmp-rb">
                <span className="cmp-name">
                  RapidBrains
                </span>
              </div>
              {" "}
              <div className="cmp-label">
                Time to a specialist
              </div>
              <div className="cmp-cell">
                Days, you screen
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
                Specialist vetting
              </div>
              <div className="cmp-cell">
                Self-reported
              </div>
              <div className="cmp-cell">
                Consultancy’s own
              </div>
              <div className="cmp-cell">
                Your interviews
              </div>
              <div className="cmp-cell cmp-rb">
                Hands-on, by practitioners
              </div>
              {" "}
              <div className="cmp-label">
                Works in your teams
              </div>
              <div className="cmp-cell">
                Varies
              </div>
              <div className="cmp-cell">
                Usually separate
              </div>
              <div className="cmp-cell">
                Yes
              </div>
              <div className="cmp-cell cmp-rb">
                Yes, embedded in your squads
              </div>
              {" "}
              <div className="cmp-label">
                Cost
              </div>
              <div className="cmp-cell">
                Varies widely
              </div>
              <div className="cmp-cell">
                Premium day rates
              </div>
              <div className="cmp-cell">
                Salary plus hiring costs
              </div>
              <div className="cmp-cell cmp-rb">
                Flat rates, zero hiring fee
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Scale up or down
              </div>
              <div className="cmp-cell cmp-last">
                Per freelancer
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
