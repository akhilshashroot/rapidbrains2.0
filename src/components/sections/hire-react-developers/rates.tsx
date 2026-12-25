export default function RatesSection() {
  return (
    <section className="rbh-sec rbh-sec--soft" id="rates">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              REACT.JS DEVELOPER RATES
            </span>
            <h2 className="rbh-h2">
              React.js developer rates.
              <br />
              <span>
                Known before you interview.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            A senior React.js developer costs about €78,000 a year in Germany, £75,000 in the UK, $128,000 in the US and A$142,000 in Australia, plus employer costs. RapidBrains rates cover vetting, payroll, compliance and replacement.
          </p>
          {" "}
        </div>
        {" "}
        <div className="rbh-ladder">
          {" "}
          <article className="rbh-step rbh-rv">
            <span className="rbh-step-tag">
              JUNIOR · 1–2 YRS
            </span>
            <strong>
              $19–24
              <small>
                {" /hr"}
              </small>
            </strong>
            <em>
              ≈ $3,290–4,160 a month
            </em>
            <p>
              Builds components from clear specs and fixes UI bugs under review.
            </p>
            <ul>
              <li>
                Components from Figma
              </li>
              <li>
                API wiring and forms
              </li>
              <li>
                Bug fixes, small features
              </li>
            </ul>
          </article>
          {" "}
          <article className="rbh-step rbh-rv">
            <span className="rbh-step-tag">
              MID-LEVEL · 3–5 YRS
            </span>
            <strong>
              $24–32
              <small>
                {" /hr"}
              </small>
            </strong>
            <em>
              ≈ $4,160–5,550 a month
            </em>
            <p>
              Ships features independently and writes tests without being asked.
            </p>
            <ul>
              <li>
                Features end to end
              </li>
              <li>
                State and data fetching
              </li>
              <li>
                Unit and component tests
              </li>
            </ul>
          </article>
          {" "}
          <article className="rbh-step rbh-step--pop rbh-rv">
            <span className="rbh-step-flag">
              Most requested
            </span>
            <span className="rbh-step-tag">
              SENIOR · 5–8 YRS
            </span>
            <strong>
              $32–42
              <small>
                {" /hr"}
              </small>
            </strong>
            <em>
              ≈ $5,550–7,280 a month
            </em>
            <p>
              Owns a product area, sets patterns and keeps the app fast.
            </p>
            <ul>
              <li>
                Next.js rendering choices
              </li>
              <li>
                Performance and accessibility
              </li>
              <li>
                Code review and mentoring
              </li>
            </ul>
          </article>
          {" "}
          <article className="rbh-step rbh-rv">
            <span className="rbh-step-tag">
              LEAD / ARCHITECT · 8+ YRS
            </span>
            <strong>
              $42–55
              <small>
                {" /hr"}
              </small>
            </strong>
            <em>
              ≈ $7,280–9,530 a month
            </em>
            <p>
              Designs front-end architecture and leads a React.js team.
            </p>
            <ul>
              <li>
                Architecture, design systems
              </li>
              <li>
                Migrations and roadmaps
              </li>
              <li>
                Hiring and team leadership
              </li>
            </ul>
          </article>
          {" "}
        </div>
        {" "}
        <div className="rbh-calc rbh-rv">
          {" "}
          <div className="rbh-calc-in">
            {" "}
            <h3>
              React.js cost estimator
            </h3>
            {" "}
            <p>
              See what your React.js team costs compared with hiring locally.
            </p>
            {" "}
            <div className="rbh-field">
              <label>
                SENIORITY
              </label>
              <div className="rbh-seg" id="segLevel">
                <button type="button">
                  Junior
                </button>
                <button type="button">
                  Mid
                </button>
                <button type="button" className="on">
                  Senior
                </button>
                <button type="button">
                  Lead
                </button>
              </div>
            </div>
            {" "}
            <div className="rbh-field">
              <label>
                ENGAGEMENT
              </label>
              <div className="rbh-seg" id="segEng">
                <button type="button" className="on">
                  Full-time
                </button>
                <button type="button">
                  Part-time
                </button>
              </div>
            </div>
            {" "}
            <div className="rbh-field">
              <label>
                {"TEAM SIZE "}
                <b id="teamLabel">
                  2 developers
                </b>
              </label>
              <input id="teamSize" type="range" min="1" max="15" defaultValue="2" aria-label="Team size" />
            </div>
            {" "}
            <div className="rbh-field">
              <label>
                {"DURATION "}
                <b id="durationLabel">
                  6 months
                </b>
              </label>
              <input id="duration" type="range" min="1" max="24" defaultValue="6" aria-label="Duration in months" />
            </div>
            {" "}
            <div className="rbh-field" style={{ margin: "0" }}>
              <label>
                COMPARE WITH A LOCAL HIRE IN
              </label>
              <div className="rbh-seg" id="segMarket">
                <button type="button" className="on">
                  Germany
                </button>
                <button type="button">
                  United States
                </button>
                <button type="button">
                  United Kingdom
                </button>
                <button type="button">
                  Australia
                </button>
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <div className="rbh-calc-out">
            {" "}
            <small className="rbh-tlabel">
              ESTIMATED MONTHLY COST
            </small>
            {" "}
            <div className="rbh-total" id="monthlyCost">
              $12,800
            </div>
            {" "}
            <div className="rbh-sum" id="priceSummary">
              2 × Senior React.js · Full-time
            </div>
            {" "}
            <div className="rbh-bars">
              {" "}
              <div className="rbh-bar rbh-bar--rb">
                <label>
                  <span>
                    With RapidBrains
                  </span>
                  <b id="rbCost">
                    $12,800
                  </b>
                </label>
                <div>
                  <i id="rbBar" style={{ width: "46%" }} />
                </div>
              </div>
              {" "}
              <div className="rbh-bar rbh-bar--loc">
                <label>
                  <span id="locLabel">
                    Local hire, United States
                  </span>
                  <b id="localCost">
                    $27,600
                  </b>
                </label>
                <div>
                  <i id="locBar" style={{ width: "100%" }} />
                </div>
              </div>
              {" "}
            </div>
            {" "}
            <div className="rbh-save">
              <span>
                {"You save "}
                <b id="savePct">
                  54%
                </b>
                {" over "}
                <span id="durTxt">
                  6 months
                </span>
              </span>
              <b id="saveCost">
                $88,800
              </b>
            </div>
            {" "}
            <ul className="rbh-incl">
              <li>
                No placement fee
              </li>
              <li>
                No lock-in
              </li>
              <li>
                {"Payroll & compliance included"}
              </li>
            </ul>
            {" "}
            <p className="rbh-fine">
              Indicative, in USD. Germany benchmark: average React developer salaries by level (OfferZen, Indeed, PayScale) plus about 21% employer social security (GTAI), converted at 1 EUR ≈ 1.16 USD. Other markets show base salary only. Invoices are available in EUR.
            </p>
            {" "}
            <a className="rbh-btn" href="#callback">
              Get an exact quote
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
