export default function HowSection() {
  return (
    <section className="content-section lx-pipe" id="how">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-split-head">
          <div>
            <h2>
              From thousands of profiles
              <br />
              to the right few.
            </h2>
            <p>
              Six stages run behind every role you share with us.
            </p>
          </div>
          <p className="hod-split-aside">
            Click a stage to see what Lens does there.
          </p>
        </div>
        {" "}
        <div className="lx-steps" role="tablist" aria-label="Lens pipeline">
          {" "}
          <button type="button" role="tab" data-i="0" className="on">
            <em>
              01
            </em>
            Ingest
          </button>
          {" "}
          <button type="button" role="tab" data-i="1">
            <em>
              02
            </em>
            Understand
          </button>
          {" "}
          <button type="button" role="tab" data-i="2">
            <em>
              03
            </em>
            Match
          </button>
          {" "}
          <button type="button" role="tab" data-i="3">
            <em>
              04
            </em>
            Score
          </button>
          {" "}
          <button type="button" role="tab" data-i="4">
            <em>
              05
            </em>
            Screen
          </button>
          {" "}
          <button type="button" role="tab" data-i="5">
            <em>
              06
            </em>
            Shortlist
          </button>
          {" "}
          <span className="lx-steps-bar">
            <i id="lxStepBar" />
          </span>
          {" "}
        </div>
        {" "}
        <div className="lx-stage" id="lxStage" role="tabpanel" aria-live="polite" />
        {" "}
      </div>
      {" "}
    </section>
  );
}
