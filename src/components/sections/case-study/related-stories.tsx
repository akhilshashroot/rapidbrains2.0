import { href } from "@/lib/paths";

export default function RelatedStoriesSection() {
  return (
    <section style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="bar">
          <div>
            <span className="eb">
              <i />
              More case studies
            </span>
            <h2 style={{ fontSize: "clamp(28px,2.6vw,42px)", marginTop: "12px" }}>
              {"Related "}
              <span>
                stories.
              </span>
            </h2>
          </div>
          <a className="btn btn--ghost" href={href("/insights/#case-studies")}>
            View all
          </a>
        </div>
        <div className="grid grid4">
          <a className="card" href={href("/case-study/#fintech")}>
            <div className="thumb t2">
              <em>
                Fintech
              </em>
              <div>
                <strong>
                  3
                </strong>
                <small>
                  workstreams staffed in parallel
                </small>
              </div>
            </div>
            <div className="card-b">
              <span className="k">
                Scale-up · Dedicated Teams
              </span>
              <h3>
                How a European payments scale-up built a PCI DSS-ready payments engineering team
              </h3>
              <span className="rd">
                Read case study →
              </span>
            </div>
          </a>
          <a className="card" href={href("/case-study/#automotive")}>
            <div className="thumb t3">
              <em>
                Automotive
              </em>
              <div>
                <strong>
                  SOP
                </strong>
                <small>
                  start-of-production dates protected
                </small>
              </div>
            </div>
            <div className="card-b">
              <span className="k">
                Enterprise · Dedicated Teams
              </span>
              <h3>
                How a German automotive supplier scaled embedded and AUTOSAR software capacity
              </h3>
              <span className="rd">
                Read case study →
              </span>
            </div>
          </a>
          <a className="card" href={href("/case-study/#saas")}>
            <div className="thumb t1">
              <em>
                SaaS
              </em>
              <div>
                <strong>
                  1 quarter
                </strong>
                <small>
                  to ship enterprise SSO
                </small>
              </div>
            </div>
            <div className="card-b">
              <span className="k">
                Scale-up · Hire on Demand
              </span>
              <h3>
                How a US B2B SaaS company shipped enterprise SSO and SOC 2 readiness in one quarter
              </h3>
              <span className="rd">
                Read case study →
              </span>
            </div>
          </a>
          <a className="card" href={href("/case-study/#logistics")}>
            <div className="thumb t2">
              <em>
                Logistics
              </em>
              <div>
                <strong>
                  Real time
                </strong>
                <small>
                  shipment visibility across the network
                </small>
              </div>
            </div>
            <div className="card-b">
              <span className="k">
                Enterprise · Dedicated Teams
              </span>
              <h3>
                How a European logistics operator modernised its TMS and real-time shipment tracking
              </h3>
              <span className="rd">
                Read case study →
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
