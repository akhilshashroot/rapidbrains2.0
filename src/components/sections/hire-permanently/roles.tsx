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
              {"ROLES, SALARIES & FEES"}
            </span>
            <h2>
              {"Who we hire permanently, "}
              <span className="muted-word">
                and what it costs.
              </span>
            </h2>
          </div>
          {" "}
          <p>
            Pick a category to see typical salaries by seniority for remote talent. Your one-time fee is 9% of the hire’s annual gross base salary.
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
            <div className="hod-seg" role="group" aria-label="Highlight seniority" id="rcSeg">
              {" "}
              <button data-lvl="0">
                Mid
              </button>
              <button data-lvl="1" className="on">
                Senior
              </button>
              <button data-lvl="2">
                Lead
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
                  Start a search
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
                      Role
                    </th>
                    <th>
                      Key skills
                    </th>
                    <th data-col="0">
                      Mid
                      <small>
                        3–5 yrs
                      </small>
                    </th>
                    <th data-col="1">
                      Senior
                      <small>
                        5–8 yrs
                      </small>
                    </th>
                    <th data-col="2">
                      Lead
                      <small>
                        8+ yrs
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
          <div className="hod-cmp-strip" aria-label="Compare with an agency fee">
            {" "}
            <div className="hod-cmp-who">
              <span className="hod-cmp-eyebrow">
                Compare with an agency fee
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
              Typical agency fee
              <select id="cmpMkt" />
            </label>
            {" "}
            <label>
              {"Annual gross base salary "}
              <output id="cmpSalOut">
                —
              </output>
              <input type="range" id="cmpSal" min="30000" max="250000" step="5000" defaultValue="60000" aria-label="cmpSal" />
            </label>
            {" "}
            <div className="hod-cmp-bars">
              {" "}
              <div>
                <span>
                  Typical agency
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
                  RapidBrains (9%)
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
                Fee saving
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
