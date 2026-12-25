import type { CSSProperties } from "react";

export default function YourOptionsForIndustrialSoftwareCapacitySection() {
  return (
    <section className="hod-block content-section sf-compare">
      {" "}
      <div className="wrap">
        {" "}
        <h2 className="sf-h2">
          {"Your options for industrial software capacity, "}
          <span className="muted-word">
            compared.
          </span>
        </h2>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Industrial software capacity options compared" style={{ "--n": "3", "--r": "6" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  System integrators
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Contract agencies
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
                Industrial-specific vetting
              </div>
              <div className="cmp-cell">
                Integrator’s own
              </div>
              <div className="cmp-cell">
                CV screening
              </div>
              <div className="cmp-cell">
                Your interviews
              </div>
              <div className="cmp-cell cmp-rb">
                MES, OPC UA, SCADA, ERP
              </div>
              {" "}
              <div className="cmp-label">
                Works to your standards
              </div>
              <div className="cmp-cell">
                Their templates
              </div>
              <div className="cmp-cell">
                Varies
              </div>
              <div className="cmp-cell">
                Yes
              </div>
              <div className="cmp-cell cmp-rb">
                Yes, your architecture and procedures
              </div>
              {" "}
              <div className="cmp-label">
                {"IP & configurations"}
              </div>
              <div className="cmp-cell">
                Often retained
              </div>
              <div className="cmp-cell">
                Contract by contract
              </div>
              <div className="cmp-cell">
                Yes
              </div>
              <div className="cmp-cell cmp-rb">
                Assigned to you day one
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Scale up or down
              </div>
              <div className="cmp-cell cmp-last">
                New statement of work
              </div>
              <div className="cmp-cell cmp-last">
                Per contractor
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
