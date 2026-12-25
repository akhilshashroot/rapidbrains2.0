import type { CSSProperties } from "react";

export default function CompliantFastAndOneFlatPriceSection() {
  return (
    <div className="wrap hod-layout hod-layout--plain">
      {" "}
      <article className="hod-article">
        {" "}
        <section id="what" className="hod-block">
          {" "}
          <h2>
            {"Compliant, fast "}
            <span>
              and one flat price.
            </span>
          </h2>
          {" "}
          <div className="hod-od">
            {" "}
            <div className="hod-od-card" style={{ "--tint": "rgba(255,169,211,.30)" } as CSSProperties}>
              {" "}
              <div className="hod-od-top">
                <span>
                  Employ anywhere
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
                  Europe
                </span>
                <span className="on">
                  <i>
                    ✓
                  </i>
                  Asia
                </span>
                <span>
                  <i>
                    ✓
                  </i>
                  Americas
                </span>
              </div>
              {" "}
              <b>
                No entity, no local paperwork
              </b>
              {" "}
              <p>
                We are the legal employer in the hire’s country. You skip entity setup, local payroll and tax registration.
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
                    Request
                  </span>
                  <span className="done">
                    Contract
                  </span>
                  <span>
                    Onboarded
                  </span>
                </div>
                <div className="hod-od-bar">
                  <i />
                </div>
                <small>
                  Day 0 → Day 5–10
                </small>
              </div>
              {" "}
              <b>
                Signed contract in days, not months
              </b>
              {" "}
              <p>
                Tell us the role, country and salary. We issue a compliant local contract and onboard your hire.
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
                Monthly payroll, tax filings, statutory benefits and HR documents are ours to run.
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
