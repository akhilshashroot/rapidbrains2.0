import type { CSSProperties } from "react";

export default function FastFlexibleAndFullyHandledSection() {
  return (
    <div className="wrap hod-layout hod-layout--plain">
      {" "}
      <article className="hod-article">
        {" "}
        <section id="what" className="hod-block">
          {" "}
          <h2>
            {"Fast, flexible "}
            <span>
              and fully handled.
            </span>
          </h2>
          {" "}
          <div className="hod-od">
            {" "}
            <div className="hod-od-card" style={{ "--tint": "rgba(255,169,211,.30)" } as CSSProperties}>
              {" "}
              <div className="hod-od-top">
                <span>
                  Flexible commitment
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
                  Hourly
                </span>
                <span className="on">
                  <i>
                    ✓
                  </i>
                  Part-time
                </span>
                <span>
                  <i>
                    ✓
                  </i>
                  Full-time
                </span>
              </div>
              {" "}
              <b>
                Scale up or down as plans change
              </b>
              {" "}
              <p>
                Hire IT contractors hourly, part-time or full-time. Extend, pause or end as plans change.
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
                    Interview
                  </span>
                  <span>
                    Onboarded
                  </span>
                </div>
                <div className="hod-od-bar">
                  <i />
                </div>
                <small>
                  Hour 0 → Hour 24
                </small>
              </div>
              {" "}
              <b>
                From brief to onboarded in 24 hours
              </b>
              {" "}
              <p>
                LENS matches your brief to pre-vetted, available talent, so you can interview and onboard the same day.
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
                  Contract
                </span>
                <span>
                  Payroll
                </span>
                <span>
                  Taxes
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
                Contracts, local payroll, taxes and compliance are ours to run.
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
