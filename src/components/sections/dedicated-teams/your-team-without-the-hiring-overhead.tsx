import type { CSSProperties } from "react";

export default function YourTeamWithoutTheHiringOverheadSection() {
  return (
    <div className="wrap hod-layout hod-layout--plain">
      {" "}
      <article className="hod-article">
        {" "}
        <section id="what" className="hod-block">
          {" "}
          <h2>
            {"Your team, "}
            <span>
              without the hiring overhead.
            </span>
          </h2>
          {" "}
          <div className="hod-od">
            {" "}
            <div className="hod-od-card" style={{ "--tint": "rgba(255,169,211,.30)" } as CSSProperties}>
              {" "}
              <div className="hod-od-top">
                <span>
                  Built to fit
                </span>
                <i>
                  01
                </i>
              </div>
              {" "}
              <div className="hod-od-ui hod-od-seg">
                <span>
                  <i>
                    ✓
                  </i>
                  Squad
                </span>
                <span className="on">
                  <i>
                    ✓
                  </i>
                  Pod
                </span>
                <span>
                  <i>
                    ✓
                  </i>
                  Full team
                </span>
              </div>
              {" "}
              <b>
                The right mix of roles
              </b>
              {" "}
              <p>
                Engineers, QA, design and a team lead, sized to your roadmap and budget.
              </p>
              {" "}
            </div>
            {" "}
            <div className="hod-od-card" style={{ "--tint": "rgba(211,174,255,.32)" } as CSSProperties}>
              {" "}
              <div className="hod-od-top">
                <span>
                  A fast start
                </span>
                <i>
                  02
                </i>
              </div>
              {" "}
              <div className="hod-od-ui hod-od-track">
                <div className="hod-od-steps">
                  <span className="done">
                    Brief
                  </span>
                  <span className="done">
                    Team plan
                  </span>
                  <span>
                    Kick-off
                  </span>
                </div>
                <div className="hod-od-bar">
                  <i />
                </div>
                <small>
                  Day 0 → Week 2–3
                </small>
              </div>
              {" "}
              <b>
                Kick-off in 2–3 weeks
              </b>
              {" "}
              <p>
                The first engineers start in 24 hours; the full team is assembled in two to three weeks.
              </p>
              {" "}
            </div>
            {" "}
            <div className="hod-od-card" style={{ "--tint": "rgba(157,202,255,.34)" } as CSSProperties}>
              {" "}
              <div className="hod-od-top">
                <span>
                  Fully handled
                </span>
                <i>
                  03
                </i>
              </div>
              {" "}
              <div className="hod-od-ui hod-od-checks">
                <span>
                  Payroll
                </span>
                <span>
                  Retention
                </span>
                <span>
                  Replacement
                </span>
                <span>
                  Compliance
                </span>
              </div>
              {" "}
              <b>
                One invoice, zero admin
              </b>
              {" "}
              <p>
                Payroll, compliance, retention and replacements are ours. Delivery stays in your hands.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </article>
      {" "}
    </div>
  );
}
