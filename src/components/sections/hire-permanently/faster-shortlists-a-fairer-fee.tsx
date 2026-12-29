import type { CSSProperties } from "react";

export default function FasterShortlistsAFairerFeeSection() {
  return (
    <div className="wrap hod-layout hod-layout--plain">
      {" "}
      <article className="hod-article">
        {" "}
        <section id="what" className="hod-block">
          {" "}
          <h2>
            {"Faster shortlists, "}
            <span>
              a fairer fee.
            </span>
          </h2>
          {" "}
          <div className="hod-od">
            {" "}
            <div className="hod-od-card" style={{ "--tint": "rgba(255,169,211,.30)" } as CSSProperties}>
              {" "}
              <div className="hod-od-top">
                <span>
                  Any level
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
                  Specialist
                </span>
                <span className="on">
                  <i>
                    ✓
                  </i>
                  Senior
                </span>
                <span>
                  <i>
                    ✓
                  </i>
                  Leadership
                </span>
              </div>
              {" "}
              <b>
                From engineers to CTOs
              </b>
              {" "}
              <p>
                Direct hire recruitment for developers, architects, data and AI specialists, engineering managers and technology leaders.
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
                    Shortlist
                  </span>
                  <span>
                    Offer
                  </span>
                </div>
                <div className="hod-od-bar">
                  <i />
                </div>
                <small>
                  Day 0 → Day 3–5
                </small>
              </div>
              {" "}
              <b>
                Pre-vetted shortlist in days
              </b>
              {" "}
              <p>
                Lens AI searches a vetted network first, so you meet strong candidates in days, not weeks.
              </p>
              {" "}
            </div>
            {" "}
            <div className="hod-od-card" style={{ "--tint": "rgba(157,202,255,.34)" } as CSSProperties}>
              {" "}
              <div className="hod-od-top">
                <span>
                  Pay on success
                </span>
                <i>
                  03
                </i>
              </div>
              {" "}
              <div className="hod-od-ui hod-od-checks">
                <span>
                  No retainer
                </span>
                <span>
                  9% fee
                </span>
                <span>
                  Guarantee
                </span>
              </div>
              {" "}
              <b>
                One fee, only when you hire
              </b>
              {" "}
              <p>
                9% of annual gross salary, invoiced when your hire starts, with a replacement guarantee.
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
