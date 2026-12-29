import type { CSSProperties } from "react";

export default function TheStartupOptionsComparedSection() {
  return (
    <section className="hod-block content-section sf-compare">
      {" "}
      <div className="wrap">
        {" "}
        <h2 className="sf-h2">
          {"The startup options, "}
          <span className="muted-word">
            compared.
          </span>
        </h2>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Startup hiring options compared" style={{ "--n": "3", "--r": "6" } as CSSProperties}>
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
                  Dev agencies
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Hiring locally
                </span>
              </div>
              <div className="cmp-head cmp-rb">
                <span className="cmp-name">
                  RapidBrains
                </span>
              </div>
              {" "}
              <div className="cmp-label">
                Time to first engineer shortlist
              </div>
              <div className="cmp-cell">
                Days, you screen
              </div>
              <div className="cmp-cell">
                2–4 weeks
              </div>
              <div className="cmp-cell">
                2–3 months
              </div>
              <div className="cmp-cell cmp-rb">
                24 hours
              </div>
              {" "}
              <div className="cmp-label">
                Vetting
              </div>
              <div className="cmp-cell">
                Self-reported
              </div>
              <div className="cmp-cell">
                Agency’s own
              </div>
              <div className="cmp-cell">
                Your interviews
              </div>
              <div className="cmp-cell cmp-rb">
                5-stage, by practitioners
              </div>
              {" "}
              <div className="cmp-label">
                Cost model
              </div>
              <div className="cmp-cell">
                Hourly + platform fees
              </div>
              <div className="cmp-cell">
                Fixed projects + changes
              </div>
              <div className="cmp-cell">
                Salary + 20% recruiter fee
              </div>
              <div className="cmp-cell cmp-rb">
                Hourly, all-inclusive, no fee
              </div>
              {" "}
              <div className="cmp-label">
                Scale up or down
              </div>
              <div className="cmp-cell">
                Per freelancer
              </div>
              <div className="cmp-cell">
                New statement of work
              </div>
              <div className="cmp-cell">
                Slow and costly
              </div>
              <div className="cmp-cell cmp-rb">
                Any month
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Long-term team scaling
              </div>
              <div className="cmp-cell cmp-last">
                Build and coordinate freelancers individually
              </div>
              <div className="cmp-cell cmp-last">
                Expand through the agency’s delivery model
              </div>
              <div className="cmp-cell cmp-last">
                Build and manage your team in-house
              </div>
              <div className="cmp-cell cmp-rb cmp-last">
                Scale from individual contractors to dedicated teams, permanent hires and EOR, through one partner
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
