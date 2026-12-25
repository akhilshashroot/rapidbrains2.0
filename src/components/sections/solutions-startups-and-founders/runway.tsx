export default function RunwaySection() {
  return (
    <section className="content-section sf-runway" id="runway">
      {" "}
      <div className="wrap">
        {" "}
        <div className="sf-run-box">
          {" "}
          <div className="sf-run-in">
            {" "}
            <h2>
              {"What it does "}
              <span className="muted-word">
                to your runway.
              </span>
            </h2>
            {" "}
            <p id="sfRunTeam" />
            {" "}
            <label>
              {"Cash in the bank "}
              <output id="sfCashOut" />
              <input type="range" id="sfCash" min="250000" max="10000000" step="250000" defaultValue="2000000" aria-label="sfCash" />
            </label>
            {" "}
            <label>
              {"Other monthly burn "}
              <output id="sfBurnOut" />
              <input type="range" id="sfBurn" min="0" max="200000" step="5000" defaultValue="25000" aria-label="sfBurn" />
            </label>
            {" "}
            <small>
              Local cost uses US salary benchmarks plus 25% for taxes and benefits and a 20% recruitment fee. Benchmarks are placeholders for this preview.
            </small>
            {" "}
          </div>
          {" "}
          <div className="sf-run-out">
            {" "}
            <div className="sf-run-row">
              <span>
                With RapidBrains
              </span>
              <b>
                <em id="sfRunRB">
                  —
                </em>
                {" months"}
              </b>
              <div className="hod-bar hod-bar--rb">
                <i id="sfRunBarRB" />
              </div>
            </div>
            {" "}
            <div className="sf-run-row">
              <span>
                Hiring locally
              </span>
              <b>
                <em id="sfRunL">
                  —
                </em>
                {" months"}
              </b>
              <div className="hod-bar">
                <i id="sfRunBarL" />
              </div>
            </div>
            {" "}
            <div className="sf-run-gain">
              <small>
                Runway gained
              </small>
              <strong id="sfRunGain">
                —
              </strong>
            </div>
            {" "}
            <button className="btn" type="button" data-open-team="">
              Review my team
            </button>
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
