import type { CSSProperties } from "react";

export default function RouteSection() {
  return (
    <section className="rbh-sec" id="route">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              WHY RAPIDBRAINS
            </span>
            <h2 className="rbh-h2">
              Global hiring.
              <br />
              <span>
                Without the complexity of multiple vendors.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            Bring talent acquisition, onboarding and workforce administration together through one global talent partner.
          </p>
          {" "}
        </div>
        {" "}
        <div className="rb-cmp pc-cmp rbh-rv">
          <div className="cmp-scroll">
            <div className="cmp-grid" role="group" aria-label="Traditional route compared with RapidBrains" style={{ "--n": "1", "--r": "4" } as CSSProperties}>
              {" "}
              <div className="cmp-base-panel" aria-hidden="true" />
              <div className="cmp-rb-panel" aria-hidden="true" />
              {" "}
              <div className="cmp-head cmp-corner" />
              <div className="cmp-head">
                <span className="cmp-name">
                  Traditional route
                </span>
              </div>
              <div className="cmp-head cmp-rb">
                <span className="cmp-name">
                  RapidBrains
                </span>
              </div>
              {" "}
              <div className="cmp-label">
                Time to shortlist
              </div>
              <div className="cmp-cell">
                2–5 working days
                <small>
                  Typical recruiter shortlist time. Sources: VIQU, Pearson Carter
                </small>
              </div>
              <div className="cmp-cell cmp-rb">
                <strong>
                  24 hrs
                </strong>
                <small>
                  to matched talent profiles
                </small>
              </div>
              {" "}
              <div className="cmp-label">
                Partners to manage
              </div>
              <div className="cmp-cell">
                Multiple specialist providers
              </div>
              <div className="cmp-cell cmp-rb">
                <strong>
                  One
                </strong>
                <small>
                  dedicated point of contact
                </small>
              </div>
              {" "}
              <div className="cmp-label cmp-last">
                Contracts and billing
              </div>
              <div className="cmp-cell cmp-last">
                Separate vendor agreements and invoices
              </div>
              <div className="cmp-cell cmp-rb cmp-last">
                <strong>
                  Consolidated
                </strong>
                <small>
                  contracting and billing, where applicable
                </small>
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
