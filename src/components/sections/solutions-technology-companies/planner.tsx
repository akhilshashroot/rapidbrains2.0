export default function PlannerSection() {
  return (
    <section className="content-section sf-planner" id="planner">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-split-head">
          <div>
            <h2>
              Plan the team
              <br />
              for the gap you need to fill.
            </h2>
            <p>
              Pick a goal to load a typical team of specialist engineers for software companies, then make it yours.
            </p>
          </div>
          <p className="hod-split-aside">
            Click a role for details. Use + and − to set numbers. Photos are illustrative.
          </p>
        </div>
        {" "}
        <div className="sf-stage-tabs" role="tablist">
          {" "}
          <button type="button" role="tab" data-s="ai">
            <em>
              01
            </em>
            Add AI capability
          </button>
          {" "}
          <button type="button" role="tab" data-s="plat">
            <em>
              02
            </em>
            {"Platform & DevEx"}
          </button>
          {" "}
          <button type="button" role="tab" data-s="sec">
            <em>
              03
            </em>
            Security uplift
          </button>
          {" "}
          <button type="button" role="tab" data-s="backlog">
            <em>
              04
            </em>
            Clear the backlog
          </button>
          {" "}
        </div>
        {" "}
        <div className="sf-stage-card">
          {" "}
          <div>
            <span className="sf-eyebrow" id="sfStageT" />
            <p id="sfStageCh" />
          </div>
          {" "}
          <dl>
            <div>
              <dt>
                Team
              </dt>
              <dd id="sfStageSize" />
            </div>
            <div>
              <dt>
                Model
              </dt>
              <dd id="sfStageModel" />
            </div>
            <div>
              <dt>
                Start
              </dt>
              <dd id="sfStageStart" />
            </div>
          </dl>
          {" "}
        </div>
        {" "}
        <div className="sf-chart-wrap">
          {" "}
          <div className="sf-chart-tools">
            <span id="sfChartSum" />
            <div>
              <button className="sf-tool" type="button" data-clear="">
                Clear team
              </button>
              <button className="sf-tool sf-tool--strong" type="button" data-open-team="">
                Review team
              </button>
            </div>
          </div>
          {" "}
          <div className="sf-chart" id="sfChart" />
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
