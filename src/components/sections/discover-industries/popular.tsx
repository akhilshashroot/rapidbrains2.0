export default function PopularSection() {
  return (
    <section className="content-section dc-popular" id="popular">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Most hired "}
              <span className="muted-word">
                by industry.
              </span>
            </h2>
          </div>
          <p>
            The sectors we staff most. Each card shows the standards our talent typically works with in that industry.
          </p>
        </div>
        {" "}
        <div className="hod-chips dc-chips" id="dcChips">
          <button className="on" data-c="all">
            All
          </button>
          <button data-c="Financial Services">
            Financial Services
          </button>
          <button data-c={"Health & Life Sciences"}>
            Health
          </button>
          <button data-c={"Digital & Consumer"}>
            Digital
          </button>
          <button data-c={"Industrial & Mobility"}>
            Industrial
          </button>
          <button data-c="Infrastructure">
            Infrastructure
          </button>
          <button data-c={"Public & Education"}>
            Public
          </button>
        </div>
        {" "}
        <div className="dc-grid" id="dcGrid">
          <a className="dc-card" href="#" data-cat="Financial Services" data-name="fintech financial services banking payments">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="5" width="19" height="14" rx="2" />
                  <path d="M2.5 10h19M6 15h4" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  138
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              {"Fintech & Financial Services"}
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              PSD2 · BaFin · PCI DSS
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    26.4k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Health & Life Sciences"} data-name="healthcare life sciences medtech pharma">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2c0 5.4 8.8 11.4 8.8 11.4s8.8-6 8.8-11.4z" />
                  <path d="M3.5 12h4l2-3 3 6 2-3h6" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  96
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              {"Healthcare & Life Sciences"}
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              HIPAA · GDPR · MDR
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    18.1k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Digital & Consumer"} data-name="technology saas software">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 12 3.5 3.5 0 0 0 6 19z" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  274
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              {"Technology & SaaS"}
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              SOC 2 · ISO 27001
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    61.5k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Digital & Consumer"} data-name="e-commerce ecommerce retail">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="9" cy="20" r="1.3" />
                  <circle cx="18" cy="20" r="1.3" />
                  <path d="M2.5 3.5h3l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5l1.4-6.8H6.4" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  121
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              {"E-commerce & Retail"}
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              PCI DSS · GDPR
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    23.7k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Industrial & Mobility"} data-name="manufacturing industrial industry 4.0">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21V10l6 4V10l6 4V6l6-3v18z" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  58
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Manufacturing
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              IEC 62443 · Industry 4.0
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    11.3k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Infrastructure" data-name="logistics supply chain">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 6h11v10H3z" />
                  <path d="M14 10h4l3 3v3h-7" />
                  <circle cx="7" cy="18" r="2" />
                  <circle cx="17" cy="18" r="2" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  47
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Logistics
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              EDI · GS1
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    9.4k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Infrastructure" data-name="energy utilities">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  34
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              {"Energy & Utilities"}
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              NIS2 · KRITIS
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    6.2k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Industrial & Mobility"} data-name="automotive mobility">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 17h14v-4l-2-5H7l-2 5z" />
                  <circle cx="8" cy="17" r="1.8" />
                  <circle cx="16" cy="17" r="1.8" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  52
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Automotive
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              ISO 26262 · ASPICE
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    10.6k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Financial Services" data-name="insurance insurtech">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z" />
                  <path d="M12 12v7a2 2 0 0 1-4 0" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  39
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Insurance
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              Solvency II · DORA
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    7.8k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Public & Education"} data-name="edtech education">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v16H5.5A1.5 1.5 0 0 0 4 20.5z" />
                  <path d="M4 20.5A1.5 1.5 0 0 0 5.5 22H20" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  44
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              EdTech
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              GDPR · WCAG 2.1
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    8.3k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Digital & Consumer"} data-name="media entertainment streaming">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="4" width="19" height="16" rx="3" />
                  <path d="m10 9 5 3-5 3z" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  37
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Media
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              DRM · GDPR
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    7.1k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Public & Education"} data-name="public sector government">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21h18M4 10h16M12 3l8 5H4z" />
                  <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  21
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Public Sector
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" developers"}
              </span>
            </b>
            <small>
              BSI C5 · eIDAS
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    4.3k
                  </mark>
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
        </div>
        {" "}
        <p className="dc-empty" id="dcEmpty" hidden>
          {"No match in the most-hired industries. Check the full index below, or "}
          <a href="#callback">
            tell us what you need
          </a>
          .
        </p>
        {" "}
      </div>
      {" "}
    </section>
  );
}
