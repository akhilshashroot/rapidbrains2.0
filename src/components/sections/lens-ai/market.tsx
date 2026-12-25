import type { CSSProperties } from "react";

export default function MarketSection() {
  return (
    <section className="content-section lx-sec lx-sec--tint" id="market">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="lx-tag">
              Talent market intelligence
            </span>
            <h2>
              {"Know the market "}
              <span className="muted-word">
                before you hire.
              </span>
            </h2>
          </div>
          <p>
            For any role, Lens builds a live picture of the talent pool, so we can advise you on availability, seniority and budget, not just send CVs.
          </p>
        </div>
        {" "}
        <div className="lx-dash">
          {" "}
          <div className="lx-tile lx-tile--gauge">
            <small>
              Talent availability
            </small>
            <div className="lx-gauge">
              <svg viewBox="0 0 200 110" aria-hidden="true">
                <path d="M15 100a85 85 0 0 1 170 0" className="lx-g-bg" />
                <path d="M15 100a85 85 0 0 1 170 0" className="lx-g-fg" id="lxGauge" />
              </svg>
              <b>
                72%
              </b>
            </div>
            <span>
              High availability · sample
            </span>
          </div>
          {" "}
          <div className="lx-tile">
            <small>
              Experience pyramid
            </small>
            <div className="lx-pyr">
              <div style={{ "--w": "38%" } as CSSProperties}>
                <span>
                  Lead
                </span>
              </div>
              <div style={{ "--w": "64%" } as CSSProperties}>
                <span>
                  Senior
                </span>
              </div>
              <div style={{ "--w": "100%" } as CSSProperties}>
                <span>
                  Mid-level
                </span>
              </div>
              <div style={{ "--w": "78%" } as CSSProperties}>
                <span>
                  Junior
                </span>
              </div>
            </div>
          </div>
          {" "}
          <div className="lx-tile">
            <small>
              Where the talent is
            </small>
            <div className="lx-loc">
              <div>
                <span>
                  India
                </span>
                <i style={{ "--w": "92%" } as CSSProperties} />
              </div>
              <div>
                <span>
                  Eastern Europe
                </span>
                <i style={{ "--w": "58%" } as CSSProperties} />
              </div>
              <div>
                <span>
                  Latin America
                </span>
                <i style={{ "--w": "44%" } as CSSProperties} />
              </div>
              <div>
                <span>
                  Southeast Asia
                </span>
                <i style={{ "--w": "36%" } as CSSProperties} />
              </div>
            </div>
          </div>
          {" "}
          <div className="lx-tile lx-tile--wide">
            <small>
              Skill galaxy
            </small>
            <div className="lx-galaxy" aria-hidden="true">
              <span className="c">
                React
              </span>
              <span style={{ "--x": "-120px", "--y": "-34px" } as CSSProperties}>
                Next.js
              </span>
              <span style={{ "--x": "118px", "--y": "-40px" } as CSSProperties}>
                TypeScript
              </span>
              <span style={{ "--x": "-150px", "--y": "36px" } as CSSProperties}>
                Redux
              </span>
              <span style={{ "--x": "142px", "--y": "30px" } as CSSProperties}>
                GraphQL
              </span>
              <span style={{ "--x": "-30px", "--y": "58px" } as CSSProperties}>
                Jest
              </span>
              <span style={{ "--x": "30px", "--y": "-62px" } as CSSProperties}>
                React Native
              </span>
            </div>
          </div>
          {" "}
          <div className="lx-tile">
            <small>
              Also in every report
            </small>
            <ul className="lx-list">
              <li>
                Salary benchmarks by level
              </li>
              <li>
                Contractor rates by region
              </li>
              <li>
                Cost of agency vs direct vs RapidBrains
              </li>
              <li>
                Exportable PDF summary
              </li>
            </ul>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
