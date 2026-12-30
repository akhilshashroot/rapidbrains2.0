export default function IndexSection() {
  return (
    <section className="content-section dc-index-sec" id="index">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"All expert domains, "}
              <span className="muted-word">
                by category.
              </span>
            </h2>
          </div>
          <p>
            36 domains across 6 categories, from medicine and law to code and languages.
          </p>
        </div>
        {" "}
        <div className="dc-isearch">
          <div className="dc-search">
            <span aria-hidden="true">
              ⌕
            </span>
            <input id="dcIdxSearch" type="search" placeholder="Search all 36 domains…" autoComplete="off" aria-describedby="dcIdxCount" />
          </div>
          <span className="dc-isearch-count" id="dcIdxCount">
            Type to highlight a domain
          </span>
        </div>
        {" "}
        <div className="dc-index" id="dcIndex">
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Medicine & Health"}>
              <h3>
                {"Medicine & Health"}
              </h3>
              <ul>
                <li data-name={"physicians & clinicians"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Physicians & clinicians"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      6.2k
                    </mark>
                  </span>
                </li>
                <li data-name="nursing">
                  <a href="#">
                    <span className="dc-nm">
                      Nursing
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.3k
                    </mark>
                  </span>
                </li>
                <li data-name={"pharmacy & pharmacology"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Pharmacy & pharmacology"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.4k
                    </mark>
                  </span>
                </li>
                <li data-name={"public health & epidemiology"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Public health & epidemiology"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.9k
                    </mark>
                  </span>
                </li>
                <li data-name="dentistry">
                  <a href="#">
                    <span className="dc-nm">
                      Dentistry
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.7k
                    </mark>
                  </span>
                </li>
                <li data-name={"physical therapy & fitness"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Physical therapy & fitness"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.9k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Law">
              <h3>
                Law
              </h3>
              <ul>
                <li data-name={"litigation & disputes"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Litigation & disputes"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.4k
                    </mark>
                  </span>
                </li>
                <li data-name={"corporate & contract law"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Corporate & contract law"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.1k
                    </mark>
                  </span>
                </li>
                <li data-name={"antitrust & competition"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Antitrust & competition"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.6k
                    </mark>
                  </span>
                </li>
                <li data-name={"regulatory & compliance"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Regulatory & compliance"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.3k
                    </mark>
                  </span>
                </li>
                <li data-name="tax law">
                  <a href="#">
                    <span className="dc-nm">
                      Tax law
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.8k
                    </mark>
                  </span>
                </li>
                <li data-name={"german & eu law"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"German & EU law"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.9k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Finance & Business"}>
              <h3>
                {"Finance & Business"}
              </h3>
              <ul>
                <li data-name="investment banking">
                  <a href="#">
                    <span className="dc-nm">
                      Investment banking
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.6k
                    </mark>
                  </span>
                </li>
                <li data-name={"accounting & audit"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Accounting & audit"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.2k
                    </mark>
                  </span>
                </li>
                <li data-name="insurance">
                  <a href="#">
                    <span className="dc-nm">
                      Insurance
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.3k
                    </mark>
                  </span>
                </li>
                <li data-name={"trading & markets"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Trading & markets"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.1k
                    </mark>
                  </span>
                </li>
                <li data-name={"hr & staffing"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"HR & staffing"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.8k
                    </mark>
                  </span>
                </li>
                <li data-name={"business operations & strategy"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Business operations & strategy"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.0k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Engineering & Code"}>
              <h3>
                {"Engineering & Code"}
              </h3>
              <ul>
                <li data-name="software engineering">
                  <a href="#">
                    <span className="dc-nm">
                      Software engineering
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      9.6k
                    </mark>
                  </span>
                </li>
                <li data-name={"data science & analytics"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Data science & analytics"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      5.4k
                    </mark>
                  </span>
                </li>
                <li data-name="cybersecurity">
                  <a href="#">
                    <span className="dc-nm">
                      Cybersecurity
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.7k
                    </mark>
                  </span>
                </li>
                <li data-name="chemical engineering">
                  <a href="#">
                    <span className="dc-nm">
                      Chemical engineering
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.8k
                    </mark>
                  </span>
                </li>
                <li data-name={"mechanical & electrical engineering"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Mechanical & electrical engineering"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.2k
                    </mark>
                  </span>
                </li>
                <li data-name="civil engineering">
                  <a href="#">
                    <span className="dc-nm">
                      Civil engineering
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.7k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Science & Education"}>
              <h3>
                {"Science & Education"}
              </h3>
              <ul>
                <li data-name="physics">
                  <a href="#">
                    <span className="dc-nm">
                      Physics
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.1k
                    </mark>
                  </span>
                </li>
                <li data-name="chemistry">
                  <a href="#">
                    <span className="dc-nm">
                      Chemistry
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.3k
                    </mark>
                  </span>
                </li>
                <li data-name={"biology & life sciences"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Biology & life sciences"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.5k
                    </mark>
                  </span>
                </li>
                <li data-name="mathematics">
                  <a href="#">
                    <span className="dc-nm">
                      Mathematics
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.9k
                    </mark>
                  </span>
                </li>
                <li data-name={"higher education & teaching"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Higher education & teaching"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.6k
                    </mark>
                  </span>
                </li>
                <li data-name={"history & philosophy"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"History & philosophy"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.6k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Language & Creative"}>
              <h3>
                {"Language & Creative"}
              </h3>
              <ul>
                <li data-name={"translation & localisation"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Translation & localisation"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      3.1k
                    </mark>
                  </span>
                </li>
                <li data-name="native-language writers">
                  <a href="#">
                    <span className="dc-nm">
                      Native-language writers
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.6k
                    </mark>
                  </span>
                </li>
                <li data-name={"journalism & editing"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Journalism & editing"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.2k
                    </mark>
                  </span>
                </li>
                <li data-name={"audio & voice"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Audio & voice"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.8k
                    </mark>
                  </span>
                </li>
                <li data-name="music production">
                  <a href="#">
                    <span className="dc-nm">
                      Music production
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.4k
                    </mark>
                  </span>
                </li>
                <li data-name={"arts & design"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Arts & design"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.0k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
