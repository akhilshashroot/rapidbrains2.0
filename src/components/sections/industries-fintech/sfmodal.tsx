export default function SfmodalSection() {
  return (
    <div className="sf-modal" id="sfModal" role="dialog" aria-modal="true" aria-labelledby="sfMTitle">
      {" "}
      <button className="sf-x" type="button" id="sfModalClose" aria-label="Close">
        ×
      </button>
      {" "}
      <div className="sf-m-grid">
        {" "}
        <div className="sf-m-left">
          {" "}
          <span className="sf-eyebrow">
            Your team plan
          </span>
          <h3 id="sfMTitle">
            {"Your Fintech & Financial Services team"}
          </h3>
          {" "}
          <div className="sf-mlist" id="sfModalList" />
          {" "}
          <div className="sf-left-tools">
            <button className="sf-clear" type="button" data-clear="">
              Clear team
            </button>
          </div>
          {" "}
        </div>
        {" "}
        <div className="sf-m-right">
          {" "}
          <div className="sf-mt">
            <small>
              Monthly team cost
            </small>
            <strong id="sfMTotal" />
            <span>
              <em id="sfMYear" />
              {" a year · all-inclusive"}
            </span>
          </div>
          {" "}
          <div className="sf-mcomp">
            <div>
              <span>
                Hiring locally
              </span>
              <b id="sfMLocal" />
              <div className="hod-bar">
                <i id="sfMBarL" />
              </div>
            </div>
            <div>
              <span>
                RapidBrains
              </span>
              <b>
                per month
              </b>
              <div className="hod-bar hod-bar--rb">
                <i id="sfMBarR" />
              </div>
            </div>
          </div>
          {" "}
          <div className="sf-mstats">
            <div>
              <b id="sfMPct" />
              <small>
                lower cost
              </small>
            </div>
            <div>
              <b id="sfMSave" />
              <small>
                saved in year one
              </small>
            </div>
            <div>
              <b id="sfMRun" />
              <small>
                more engineers on your budget
              </small>
            </div>
          </div>
          {" "}
          <form className="sf-mform" id="sfMForm">
            <input required type="email" placeholder="Work email" aria-label="Work email" />
            <button className="btn" type="submit">
              Email me this team plan
            </button>
            <small>
              Free. A talent partner replies within the hour with profiles for each role.
            </small>
          </form>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
  );
}
