export default function BudgetSection() {
  return (
    <section className="content-section sf-runway" id="budget">
      {" "}
      <div className="wrap">
        {" "}
        <div className="sf-run-box">
          {" "}
          <div className="sf-run-in">
            {" "}
            <h2>
              {"What your budget "}
              <span className="muted-word">
                builds.
              </span>
            </h2>
            {" "}
            <p id="sfRunTeam" />
            {" "}
            <label>
              {"Annual engineering budget for new hires "}
              <output id="sfCashOut" />
              <input type="range" id="sfCash" min="500000" max="15000000" step="250000" defaultValue="1500000" aria-label="sfCash" />
            </label>
            {" "}
            <small>
              Local cost uses US salary benchmarks plus 25% for taxes and benefits and a 20% recruitment fee in year one. Benchmarks are placeholders for this preview.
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
                {" engineers"}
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
                {" engineers"}
              </b>
              <div className="hod-bar">
                <i id="sfRunBarL" />
              </div>
            </div>
            {" "}
            <div className="sf-run-gain">
              <small>
                Extra capacity on the same budget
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
