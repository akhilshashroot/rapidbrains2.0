export default function ScoringSection() {
  return (
    <section className="content-section lx-sec lx-sec--tint" id="scoring">
      {" "}
      <div className="wrap lx-two lx-two--rev">
        {" "}
        <div className="lx-demo lx-score">
          {" "}
          <div className="lx-score-top">
            {" "}
            <div className="lx-seg" id="lxCandSeg" role="group" aria-label="Sample candidate">
              <button type="button" className="on" data-c="0">
                Candidate A
              </button>
              <button type="button" data-c="1">
                Candidate B
              </button>
            </div>
            {" "}
            <small>
              Role: Senior React Engineer · sample
            </small>
            {" "}
          </div>
          {" "}
          <div className="lx-score-grid">
            {" "}
            <div className="lx-ring">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="50" className="lx-ring-bg" />
                <circle cx="60" cy="60" r="50" className="lx-ring-fg" id="lxRing" />
                <defs>
                  <linearGradient id="lxg" x1="0" x2="1">
                    <stop offset="0" stopColor="#ff9ebd" />
                    <stop offset="1" stopColor="#9d8bff" />
                  </linearGradient>
                </defs>
              </svg>
              <div>
                <b id="lxScore">
                  0
                </b>
                <small>
                  match score
                </small>
              </div>
            </div>
            {" "}
            <div className="lx-factors" id="lxFactors" />
            {" "}
          </div>
          {" "}
          <div className="lx-skills">
            <div>
              <small>
                Matched skills
              </small>
              <div id="lxMatched" className="lx-chips lx-chips--ok" />
            </div>
            <div>
              <small>
                Missing skills
              </small>
              <div id="lxMissing" className="lx-chips lx-chips--miss" />
            </div>
          </div>
          {" "}
          <div className="lx-verdict">
            <span className="sf-eyebrow">
              Hiring-manager summary
            </span>
            <p id="lxVerdict" />
          </div>
          {" "}
        </div>
        {" "}
        <div className="lx-copy">
          {" "}
          <span className="lx-tag">
            Match scoring
          </span>
          {" "}
          <h2>
            {"A score you can read, "}
            <span className="muted-word">
              not a black box.
            </span>
          </h2>
          {" "}
          <p>
            Every candidate gets a 0–100 score against your job description, weighted the way an experienced hiring manager thinks. You see why: which skills match, which are missing and a short written verdict.
          </p>
          {" "}
          <div className="lx-weights">
            {" "}
            <div>
              <b>
                70%
              </b>
              <span>
                Skill match
              </span>
            </div>
            {" "}
            <div>
              <b>
                20%
              </b>
              <span>
                Relevant experience
              </span>
            </div>
            {" "}
            <div>
              <b>
                5%
              </b>
              <span>
                {"Education & certifications"}
              </span>
            </div>
            {" "}
            <div>
              <b>
                5%
              </b>
              <span>
                Career stability
              </span>
            </div>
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
