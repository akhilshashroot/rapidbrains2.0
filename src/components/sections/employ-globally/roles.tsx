/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function RolesSection() {
  return (
    <section className="content-section hod-roles" id="roles">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          {" "}
          <div>
            <span className="eyebrow-small">
              {"COUNTRIES, EMPLOYER COSTS & TIMELINES"}
            </span>
            <h2>
              {"Where you can employ, "}
              <span className="muted-word">
                and what it costs.
              </span>
            </h2>
          </div>
          {" "}
          <p>
            Pick a region to see typical employer costs on top of salary, probation and onboarding time. Our fee stays $199 a month per employee in every country.
          </p>
          {" "}
        </div>
        {" "}
        <div className="hod-ratecard">
          {" "}
          <div className="hod-rc-top">
            {" "}
            <div className="hod-rc-tabs" role="tablist" id="rcTabs" />
            {" "}
            <div className="hod-seg" role="group" aria-label="Highlight column" id="rcSeg">
              {" "}
              <button data-lvl="0">
                Employer costs
              </button>
              <button data-lvl="1" className="on">
                Probation
              </button>
              <button data-lvl="2">
                Onboarding
              </button>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="hod-rc-body">
            {" "}
            <div className="hod-rc-side" id="rcSide">
              {" "}
              <img id="rcImg" src={"https://images.unsplash.com/photo-1758691737060-3814f16d5aba?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
              {" "}
              <div className="hod-rc-side-copy">
                <small id="rcCount">
                  —
                </small>
                <b id="rcTitle">
                  —
                </b>
                <p id="rcDesc">
                  —
                </p>
                <a className="btn" href="#callback">
                  Get a country quote
                </a>
              </div>
              {" "}
            </div>
            {" "}
            <div className="hod-rc-table-wrap">
              {" "}
              <table className="hod-rc-table" id="rcTable">
                <thead>
                  <tr>
                    <th>
                      Country
                    </th>
                    <th>
                      Payroll notes
                    </th>
                    <th data-col="0">
                      Employer costs
                      <small>
                        on top of salary
                      </small>
                    </th>
                    <th data-col="1">
                      Probation
                      <small>
                        typical maximum
                      </small>
                    </th>
                    <th data-col="2">
                      Onboarding
                      <small>
                        working days
                      </small>
                    </th>
                    <th />
                  </tr>
                </thead>
                <tbody />
              </table>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="hod-cmp-strip" aria-label="Compare with opening an entity">
            {" "}
            <div className="hod-cmp-who">
              <span className="hod-cmp-eyebrow">
                Compare with opening an entity
              </span>
              <b id="cmpRole">
                —
              </b>
              <small id="cmpRate">
                —
              </small>
            </div>
            {" "}
            <label>
              Country
              <select id="cmpMkt" />
            </label>
            {" "}
            <label>
              {"Annual gross salary "}
              <output id="cmpSalOut">
                —
              </output>
              <input type="range" id="cmpSal" min="20000" max="200000" step="5000" defaultValue="60000" aria-label="cmpSal" />
            </label>
            {" "}
            <div className="hod-cmp-bars">
              {" "}
              <div>
                <span>
                  Own entity
                </span>
                <b id="cmpLocal">
                  —
                </b>
                <div className="hod-bar">
                  <i id="cmpBarLocal" />
                </div>
              </div>
              {" "}
              <div>
                <span>
                  RapidBrains EOR
                </span>
                <b id="cmpRb">
                  —
                </b>
                <div className="hod-bar hod-bar--rb">
                  <i id="cmpBarRb" />
                </div>
              </div>
              {" "}
            </div>
            {" "}
            <div className="hod-cmp-save">
              <small>
                Annual saving
              </small>
              <strong id="cmpSave">
                —
              </strong>
              <span id="cmpPct">
                —
              </span>
            </div>
            {" "}
          </div>
          {" "}
          <p className="hod-cmp-fee" id="cmpFee" />
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
