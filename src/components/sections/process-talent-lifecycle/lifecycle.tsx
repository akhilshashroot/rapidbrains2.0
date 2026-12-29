export default function LifecycleSection() {
  return (
    <section className="rbh-sec rbh-sec--soft pc-stage" id="lifecycle">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              STAGE BY STAGE
            </span>
            <h2 className="rbh-h2">
              What we handle
              <br />
              <span>
                behind the scenes.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            Talent lifecycle management across four stages and 17 sub-processes. Pick a stage, then a step, to see what we check, what you get and who owns it.
          </p>
          {" "}
        </div>
        {" "}
        <div className="pc-tabs" role="tablist" aria-label="Lifecycle stages">
          <button role="tab" type="button">
            <em>
              01
            </em>
            Discover
            <small>
              3
            </small>
          </button>
          <button role="tab" type="button">
            <em>
              02
            </em>
            Deploy
            <small>
              4
            </small>
          </button>
          <button role="tab" type="button">
            <em>
              03
            </em>
            Manage
            <small>
              5
            </small>
          </button>
          <button role="tab" type="button">
            <em>
              04
            </em>
            Transition
            <small>
              5
            </small>
          </button>
        </div>
        {" "}
        <p className="pc-stage-lead">
          <b id="pcStageName">
            Discover
          </b>
          {" · "}
          <span id="pcStageLead" />
          <span id="pcStageNo" hidden />
        </p>
        {" "}
        <div className="pc-grid">
          {" "}
          <div className="pc-side">
            {" "}
            <span className="pc-count" id="pcStageCount" />
            {" "}
            <div className="pc-list" id="pcList" role="tablist" />
            {" "}
          </div>
          {" "}
          <article className="pc-panel" id="pcPanel" aria-live="polite">
            {" "}
            <span className="pc-eyebrow" id="pcEyebrow" />
            {" "}
            <h3 id="pcTitle" />
            {" "}
            <p className="pc-desc" id="pcDesc" />
            {" "}
            <div className="pc-body">
              {" "}
              <div className="pc-viz-card">
                <span id="pcVizTitle" />
                <div id="pcViz" />
              </div>
              {" "}
              <dl className="pc-facts" id="pcFacts" />
              {" "}
            </div>
            {" "}
            <div className="pc-foot">
              {" "}
              <div className="pc-acts-wrap">
                <span>
                  Activities
                </span>
                <div className="pc-acts" id="pcActs" />
              </div>
              {" "}
              <div className="pc-nav">
                <button type="button" id="pcPrev" className="pc-prev">
                  ← Previous
                </button>
                <button type="button" id="pcNext" className="pc-next">
                  Next step
                </button>
              </div>
              {" "}
            </div>
            {" "}
          </article>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
