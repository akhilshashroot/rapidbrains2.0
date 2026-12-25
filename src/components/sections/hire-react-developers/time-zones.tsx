export default function TimeZonesSection() {
  return (
    <section className="rbh-sec" id="time-zones">
      {" "}
      <div className="rbh-glow" />
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              WORKING HOURS
            </span>
            <h2 className="rbh-h2">
              React.js developers who work your hours.
              <br />
              <span>
                From anywhere, on your schedule.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            {"Developers join your stand-ups, reviews and releases in your working day. Pick your location to see how each region lines up. Where hours don't match naturally, developers work a shifted schedule, agreed in writing before day one: at least four shared hours, more on request."}
          </p>
          {" "}
        </div>
        {" "}
        <div className="rbh-planner rbh-rv">
          {" "}
          <div className="rbh-planner-top">
            <div className="rbh-seg" id="segTz">
              <button type="button" className="on" data-o="1">
                Germany (CET)
              </button>
              <button type="button" data-o="0">
                UK
              </button>
              <button type="button" data-o="-5">
                US East
              </button>
              <button type="button" data-o="-8">
                US West
              </button>
              <button type="button" data-o="4">
                UAE
              </button>
              <button type="button" data-o="8">
                Singapore
              </button>
              <button type="button" data-o="10">
                Australia East
              </button>
            </div>
            <span>
              Your day: 9:00–17:00 local · shown in UTC, standard time
            </span>
          </div>
          {" "}
          <div className="rbh-ruler">
            <div />
            <div>
              <span>
                00
              </span>
              <span>
                04
              </span>
              <span>
                08
              </span>
              <span>
                12
              </span>
              <span>
                16
              </span>
              <span>
                20
              </span>
              <span>
                24 UTC
              </span>
            </div>
            <div />
          </div>
          {" "}
          <div className="rbh-row rbh-row--you">
            <div className="rbh-row-l">
              <b>
                Your team
              </b>
              <small id="youLbl">
                Germany (CET) · 9:00–17:00
              </small>
            </div>
            <div className="rbh-track" id="trackYou" />
            <div className="rbh-row-r">
              <b>
                8 hrs
              </b>
              workday
            </div>
          </div>
          {" "}
          <div id="tzRows" />
          {" "}
          <div className="rbh-legend">
            <span>
              <i style={{ background: "rgba(17,17,20,.15)", boxShadow: "inset 0 0 0 1.5px #111" }} />
              Your workday
            </span>
            <span>
              <i style={{ background: "linear-gradient(90deg,#c9b8f2,#b7c8fb)" }} />
              Developer workday
            </span>
            <span>
              <i style={{ background: "linear-gradient(90deg,#7c5fd6,#5b7ff0)" }} />
              Shared hours
            </span>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
