export default function PopularSection() {
  return (
    <section className="content-section dc-popular" id="popular">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Most requested "}
              <span className="muted-word">
                expertise.
              </span>
            </h2>
          </div>
          <p>
            The capabilities teams ask for most. Click one to see example projects, typical team setups and starting rates.
          </p>
        </div>
        {" "}
        <div className="hod-chips dc-chips" id="dcChips">
          <button className="on" data-c="all">
            All
          </button>
          <button data-c={"Cloud & Infrastructure"}>
            {"Cloud & Infrastructure"}
          </button>
          <button data-c="Security">
            Security
          </button>
          <button data-c="Data">
            Data
          </button>
          <button data-c="Integration">
            Integration
          </button>
          <button data-c="Modernisation">
            Modernisation
          </button>
          <button data-c="Quality">
            Quality
          </button>
        </div>
        {" "}
        <div className="dc-grid" id="dcGrid">
          <a className="dc-card" href="#" data-cat={"Cloud & Infrastructure"} data-name="cloud migration">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 12 3.5 3.5 0 0 0 6 19z" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  74
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Cloud Migration
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              {"Cloud & Infrastructure"}
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    14.6k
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
          <a className="dc-card" href="#" data-cat={"Cloud & Infrastructure"} data-name="platform engineering">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m12 3 9 5-9 5-9-5 9-5z" />
                  <path d="m3 13 9 5 9-5" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  38
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Platform Engineering
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              {"Cloud & Infrastructure"}
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    7.4k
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
          <a className="dc-card" href="#" data-cat={"Cloud & Infrastructure"} data-name="site reliability">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12h4l3-8 4 16 3-8h4" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  33
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Site Reliability
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              {"Cloud & Infrastructure"}
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    6.1k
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
          <a className="dc-card" href="#" data-cat="Security" data-name="cybersecurity">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  46
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Cybersecurity
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Security
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    8.9k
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
          <a className="dc-card" href="#" data-cat="Security" data-name="devsecops">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3 4.5 6v6c0 4.4 3.2 7.9 7.5 9 4.3-1.1 7.5-4.6 7.5-9V6L12 3z" />
                  <path d="m8.8 12.2 2.2 2.2 4.4-4.6" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  27
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              DevSecOps
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Security
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    4.2k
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
          <a className="dc-card" href="#" data-cat="Data" data-name="data engineering">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
                  <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" />
                  <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  88
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Data Engineering
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Data
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    17.9k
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
          <a className="dc-card" href="#" data-cat="Data" data-name="data migration">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3l4 4-4 4" />
                  <path d="M3 7h18" />
                  <path d="M7 21l-4-4 4-4" />
                  <path d="M21 17H3" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  41
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Data Migration
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Data
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    6.6k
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
          <a className="dc-card" href="#" data-cat="Integration" data-name={"api & integrations"}>
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z" />
                  <path d="M12 18v4" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  117
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              {"API & Integrations"}
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Integration
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    22.3k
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
          <a className="dc-card" href="#" data-cat="Integration" data-name="payments integration">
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
                  25
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Payments Integration
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Integration
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    4.8k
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
          <a className="dc-card" href="#" data-cat="Integration" data-name="erp implementation">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
                  <path d="M3 8l9 5 9-5M12 13v8" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  49
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              ERP Implementation
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Integration
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    9.2k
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
          <a className="dc-card" href="#" data-cat="Modernisation" data-name="legacy modernisation">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                <mark className="ph">
                  32
                </mark>
                {" available now"}
              </span>
            </div>
            <b>
              Legacy Modernisation
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Modernisation
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    6.3k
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
          <a className="dc-card" href="#" data-cat="Quality" data-name="test automation">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#111114" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 14l4-4" />
                  <path d="M3.3 17a9 9 0 1 1 17.4 0" />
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
              Test Automation
              <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                {" experts"}
              </span>
            </b>
            <small>
              Quality
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  <mark className="ph">
                    18.5k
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
          {"No match in the most-requested list. Check the full index below, or "}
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
