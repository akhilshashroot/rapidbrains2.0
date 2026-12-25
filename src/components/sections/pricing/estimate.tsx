export default function EstimateSection() {
  return (
    <section className="rbh-sec" id="estimate">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              ESTIMATE YOUR COST
            </span>
            <h2 className="rbh-h2">
              See your monthly cost
              <br />
              <span>
                before you talk to us.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            Indicative figures. Your exact quote depends on the role, seniority and country.
          </p>
          {" "}
        </div>
        {" "}
        <div className="pr-est rbh-rv">
          {" "}
          <div className="pr-est-in">
            {" "}
            <label>
              Talent based in
            </label>
            <select className="pr-reg-sel" id="eReg" aria-label="Talent region" defaultValue="all">
              <option value="all">{"All regions"}</option>
              <option value="de">{"Germany"}</option>
              <option value="uk">{"UK"}</option>
              <option value="ee">{"Eastern Europe"}</option>
              <option value="us">{"United States"}</option>
              <option value="latam">{"LATAM"}</option>
              <option value="in">{"India"}</option>
              <option value="sea">{"South East Asia (SEA)"}</option>
              <option value="mena">{"MENA"}</option>
            </select>
            {" "}
            <label>
              Service
            </label>
            {" "}
            <div className="pr-seg" id="eSvc">
              <button type="button" className="on" data-v="contract">
                Contract
              </button>
              <button type="button" data-v="teams">
                Dedicated team
              </button>
              <button type="button" data-v="permanent">
                Permanent
              </button>
              <button type="button" data-v="eor">
                EOR
              </button>
            </div>
            {" "}
            <div className="pr-f" data-for="contract teams">
              <label>
                Seniority
              </label>
              <div className="pr-seg" id="eLvl">
                <button type="button" data-v="0">
                  Junior
                </button>
                <button type="button" data-v="1" className="on">
                  Mid-level
                </button>
                <button type="button" data-v="2">
                  Senior
                </button>
                <button type="button" data-v="3">
                  Lead
                </button>
              </div>
            </div>
            {" "}
            <div className="pr-f" data-for="teams eor">
              <label>
                {"People "}
                <b id="eNv">
                  5
                </b>
              </label>
              <input type="range" id="eN" min="1" max="20" defaultValue="5" aria-label="eN" />
            </div>
            {" "}
            <div className="pr-f" data-for="contract">
              <label>
                Hours
              </label>
              <div className="pr-seg" id="eHrs">
                <button type="button" className="on" data-v="160">
                  Full-time
                </button>
                <button type="button" data-v="80">
                  Part-time
                </button>
              </div>
            </div>
            {" "}
            <div className="pr-f" data-for="permanent">
              <label>
                {"Annual gross base salary "}
                <b id="eSv">
                  $60,000
                </b>
              </label>
              <input type="range" id="eS" min="20000" max="200000" step="5000" defaultValue="60000" aria-label="eS" />
            </div>
            {" "}
          </div>
          {" "}
          <div className="pr-est-out">
            {" "}
            <small id="eLab">
              Estimated monthly cost
            </small>
            {" "}
            <strong id="eOut">
              <span style={{ fontSize: "12px", fontWeight: "500", letterSpacing: "0", marginRight: "6px", whiteSpace: "nowrap" }}>
                Starts From
              </span>
              $4,480
            </strong>
            {" "}
            <p id="eSub">
              1 mid-level professional, full-time, all-inclusive
            </p>
            {" "}
            <ul id="eInc" />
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
