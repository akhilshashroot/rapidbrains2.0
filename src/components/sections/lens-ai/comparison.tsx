import type { CSSProperties } from "react";

export default function ComparisonSection() {
  return (
    <section className="content-section lx-sec" id="comparison">
      {" "}
      <div className="wrap">
        {" "}
        <div className="lx-cmp-head">
          <h2>
            {"What clients get "}
            <span className="muted-word">
              from it.
            </span>
          </h2>
          <p>
            How a RapidBrains shortlist compares with screening it yourself or through an agency.
          </p>
        </div>
        {" "}
        <div className="rb-cmp">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Screening compared" style={{ "--n": "2", "--r": "7" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  Job boards
                </span>
                <span className="cmp-eg">
                  You screen yourself
                </span>
              </div>
              <div className="cmp-head">
                <span className="cmp-name">
                  Recruitment agency
                </span>
                <span className="cmp-eg">
                  Manual screening
                </span>
              </div>
              <div className="cmp-head cmp-rb">
                <span className="cmp-name">
                  RapidBrains
                </span>
                <span className="cmp-eg">
                  Lens AI + recruiter review
                </span>
              </div>
              {" "}
              <div className="cmp-label">
                Finding candidates
              </div>
              <div className="cmp-cell">
                Keyword search that misses related skills
              </div>
              <div className="cmp-cell">
                Recruiter’s own network and bench
              </div>
              <div className="cmp-cell cmp-rb">
                Skill-aware search across our pool and public profiles
              </div>
              {" "}
              <div className="cmp-label">
                Comparing resumes
              </div>
              <div className="cmp-cell">
                Different templates, manual reading
              </div>
              <div className="cmp-cell">
                Reformatted by hand
              </div>
              <div className="cmp-cell cmp-rb">
                One structured RapidBrains format for every profile
              </div>
              {" "}
              <div className="cmp-label">
                Fit to your role
              </div>
              <div className="cmp-cell">
                Your own screening time
              </div>
              <div className="cmp-cell">
                Recruiter’s impression
              </div>
              <div className="cmp-cell cmp-rb">
                0–100 score with matched and missing skills explained
              </div>
              {" "}
              <div className="cmp-label">
                First-round screen
              </div>
              <div className="cmp-cell">
                You schedule every call
              </div>
              <div className="cmp-cell">
                Phone calls when the recruiter is free
              </div>
              <div className="cmp-cell cmp-rb">
                AI voice screen at the candidate’s chosen time, with transcript
              </div>
              {" "}
              <div className="cmp-label">
                Market advice
              </div>
              <div className="cmp-cell">
                None
              </div>
              <div className="cmp-cell">
                Occasional
              </div>
              <div className="cmp-cell cmp-rb">
                Availability, seniority mix and rate benchmarks per role
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Final review
              </div>
              <div className="cmp-cell cmp-last">
                You
              </div>
              <div className="cmp-cell cmp-last">
                The agency
              </div>
              <div className="cmp-cell cmp-rb cmp-last">
                A RapidBrains recruiter checks every profile before you see it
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
