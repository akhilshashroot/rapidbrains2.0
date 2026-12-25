export default function MarketSection() {
  return (
    <section className="rbh-sec" id="market">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              VS THE MARKET
            </span>
            <h2 className="rbh-h2">
              What the same hire
              <br />
              <span>
                usually costs elsewhere.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            Typical market prices for each model, next to ours.
          </p>
          {" "}
        </div>
        {" "}
        <div className="cmp-scroll rbh-rv">
          <div className="cmp-grid" role="group" aria-label="Market prices compared with RapidBrains">
            {" "}
            <div className="cmp-base-panel" aria-hidden="true" />
            <div className="cmp-rb-panel" aria-hidden="true" />
            {" "}
            <div className="cmp-head cmp-corner" />
            <div className="cmp-head">
              <span className="cmp-name">
                Typical market
              </span>
            </div>
            <div className="cmp-head cmp-rb">
              <span className="cmp-name">
                RapidBrains
              </span>
            </div>
            {" "}
            <div className="cmp-label">
              Recruitment agency fee
            </div>
            <div className="cmp-cell">
              <span>
                <mark className="ph" title="Sample data, confirm before launch">
                  15–25%
                </mark>
                {" of first-year salary"}
              </span>
            </div>
            <div className="cmp-cell cmp-rb">
              <span>
                <strong>
                  9%
                </strong>
                {" of annual gross base salary, paid on hire"}
              </span>
            </div>
            {" "}
            <div className="cmp-label">
              Employer of Record
            </div>
            <div className="cmp-cell">
              <span>
                <mark className="ph" title="Sample data, confirm before launch">
                  <span data-usd="599">
                    $599
                  </span>
                  +
                </mark>
                {" per employee per month"}
              </span>
            </div>
            <div className="cmp-cell cmp-rb">
              <span>
                <strong>
                  <mark className="ph" title="Sample data, confirm before launch">
                    <span data-usd="199">
                      $199
                    </span>
                  </mark>
                </strong>
                {" per employee per month"}
              </span>
            </div>
            {" "}
            <div className="cmp-label">
              Senior developer, Germany
            </div>
            <div className="cmp-cell">
              <span>
                About €78,000 a year plus ~21% employer costs
              </span>
            </div>
            <div className="cmp-cell cmp-rb">
              <span>
                <strong>
                  {"From "}
                  <span data-cmin="">
                    $25
                  </span>
                  /hr
                </strong>
                , all-inclusive
              </span>
            </div>
            {" "}
            <div className="cmp-label">
              Setup fees
            </div>
            <div className="cmp-cell">
              <span>
                Often charged at onboarding
              </span>
            </div>
            <div className="cmp-cell cmp-rb">
              <span>
                <strong>
                  None
                </strong>
              </span>
            </div>
            {" "}
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
