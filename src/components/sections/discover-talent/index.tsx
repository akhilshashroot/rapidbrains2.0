export default function IndexSection() {
  return (
    <section className="content-section dc-index-sec" id="index">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"All talent, "}
              <span className="muted-word">
                by filter.
              </span>
            </h2>
          </div>
          <p>
            19 filters across 4 groups. Combine them with a skill or role search to build your shortlist.
          </p>
        </div>
        {" "}
        <div className="dc-isearch">
          <div className="dc-search">
            <span aria-hidden="true">
              ⌕
            </span>
            <input id="dcIdxSearch" type="search" placeholder="Search all 19 filters…" autoComplete="off" aria-describedby="dcIdxCount" />
          </div>
          <span className="dc-isearch-count" id="dcIdxCount">
            Type to highlight a filter
          </span>
        </div>
        {" "}
        <div className="dc-index" id="dcIndex">
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Availability">
              <h3>
                Availability
              </h3>
              <ul>
                <li data-name="available now">
                  <a href="#">
                    <span className="dc-nm">
                      Available now
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      18.4k
                    </mark>
                  </span>
                </li>
                <li data-name="within 1 week">
                  <a href="#">
                    <span className="dc-nm">
                      Within 1 week
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      9.7k
                    </mark>
                  </span>
                </li>
                <li data-name="within 2 weeks">
                  <a href="#">
                    <span className="dc-nm">
                      Within 2 weeks
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      12.1k
                    </mark>
                  </span>
                </li>
                <li data-name="within 30 days">
                  <a href="#">
                    <span className="dc-nm">
                      Within 30 days
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      24.6k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Seniority">
              <h3>
                Seniority
              </h3>
              <ul>
                <li data-name="junior (1–2 yrs)">
                  <a href="#">
                    <span className="dc-nm">
                      Junior (1–2 yrs)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      96k
                    </mark>
                  </span>
                </li>
                <li data-name="mid-level (3–5 yrs)">
                  <a href="#">
                    <span className="dc-nm">
                      Mid-level (3–5 yrs)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      182k
                    </mark>
                  </span>
                </li>
                <li data-name="senior (6–9 yrs)">
                  <a href="#">
                    <span className="dc-nm">
                      Senior (6–9 yrs)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      141k
                    </mark>
                  </span>
                </li>
                <li data-name="lead (10+ yrs)">
                  <a href="#">
                    <span className="dc-nm">
                      Lead (10+ yrs)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      58k
                    </mark>
                  </span>
                </li>
                <li data-name="principal / architect">
                  <a href="#">
                    <span className="dc-nm">
                      Principal / Architect
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      23k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Region & time zone"}>
              <h3>
                {"Region & time zone"}
              </h3>
              <ul>
                <li data-name="central europe (cet)">
                  <a href="#">
                    <span className="dc-nm">
                      Central Europe (CET)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      64k
                    </mark>
                  </span>
                </li>
                <li data-name="eastern europe (eet)">
                  <a href="#">
                    <span className="dc-nm">
                      Eastern Europe (EET)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      71k
                    </mark>
                  </span>
                </li>
                <li data-name="india (ist, cet overlap)">
                  <a href="#">
                    <span className="dc-nm">
                      India (IST, CET overlap)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      212k
                    </mark>
                  </span>
                </li>
                <li data-name="latin america (us overlap)">
                  <a href="#">
                    <span className="dc-nm">
                      Latin America (US overlap)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      49k
                    </mark>
                  </span>
                </li>
                <li data-name="southeast asia">
                  <a href="#">
                    <span className="dc-nm">
                      Southeast Asia
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      38k
                    </mark>
                  </span>
                </li>
                <li data-name="us hours coverage">
                  <a href="#">
                    <span className="dc-nm">
                      US hours coverage
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      86k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Engagement type">
              <h3>
                Engagement type
              </h3>
              <ul>
                <li data-name="contract (hourly)">
                  <a href="#">
                    <span className="dc-nm">
                      Contract (hourly)
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      318k
                    </mark>
                  </span>
                </li>
                <li data-name="dedicated team">
                  <a href="#">
                    <span className="dc-nm">
                      Dedicated team
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      144k
                    </mark>
                  </span>
                </li>
                <li data-name="permanent hire">
                  <a href="#">
                    <span className="dc-nm">
                      Permanent hire
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      97k
                    </mark>
                  </span>
                </li>
                <li data-name="part-time">
                  <a href="#">
                    <span className="dc-nm">
                      Part-time
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      61k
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
