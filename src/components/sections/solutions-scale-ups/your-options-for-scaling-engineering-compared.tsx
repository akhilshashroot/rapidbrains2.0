import type { CSSProperties } from "react";

export default function YourOptionsForScalingEngineeringComparedSection() {
  return (
    <section className="hod-block content-section sf-compare">
      {" "}
      <div className="wrap">
        {" "}
        <h2 className="sf-h2">
          {"Your options for scaling engineering, "}
          <span className="muted-word">
            compared.
          </span>
        </h2>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Scale-up engineering options compared" style={{ "--n": "3", "--r": "6" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  Recruitment agencies
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Outsourcing agencies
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
                Time to add a squad
              </div>
              <div className="cmp-cell">
                3–6 months
              </div>
              <div className="cmp-cell">
                4–8 weeks
              </div>
              <div className="cmp-cell">
                6+ months
              </div>
              <div className="cmp-cell cmp-rb">
                2–3 weeks
              </div>
              {" "}
              <div className="cmp-label">
                Hiring fees
              </div>
              <div className="cmp-cell">
                15–25% per hire
              </div>
              <div className="cmp-cell">
                Built into rates
              </div>
              <div className="cmp-cell">
                Recruiter costs
              </div>
              <div className="cmp-cell cmp-rb">
                Zero
              </div>
              {" "}
              <div className="cmp-label">
                Works in your sprints and tools
              </div>
              <div className="cmp-cell">
                Yes, after hiring
              </div>
              <div className="cmp-cell">
                Usually their process
              </div>
              <div className="cmp-cell">
                Yes
              </div>
              <div className="cmp-cell cmp-rb">
                Yes, embedded in your team
              </div>
              {" "}
              <div className="cmp-label">
                Quality bar
              </div>
              <div className="cmp-cell">
                CV screening
              </div>
              <div className="cmp-cell">
                Agency’s own
              </div>
              <div className="cmp-cell">
                Your interviews
              </div>
              <div className="cmp-cell cmp-rb">
                5-stage, practitioner-led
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
