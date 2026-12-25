export default function JobsSection() {
  return (
    <section className="jb-board" id="jobs">
      {" "}
      <div className="wrap jb-grid">
        {" "}
        <aside className="jb-filters" aria-label="Filter jobs">
          {" "}
          <div className="jb-f-head">
            <b>
              Filters
            </b>
            <button type="button" id="jbReset">
              Reset
            </button>
          </div>
          {" "}
          <details className="jb-acc" open>
            <summary>
              Engagement
              <i />
            </summary>
            <div>
              <label>
                <input type="checkbox" name="type" value="Contract" />
                {" Contract"}
              </label>
              <label>
                <input type="checkbox" name="type" value="Full-time" />
                {" Full-time"}
              </label>
              <label>
                <input type="checkbox" name="type" value="Part-time" />
                {" Part-time"}
              </label>
            </div>
          </details>
          {" "}
          <details className="jb-acc" open>
            <summary>
              Category
              <i />
            </summary>
            <div>
              <label>
                <input type="checkbox" name="cat" value="Frontend" />
                {" Frontend"}
              </label>
              <label>
                <input type="checkbox" name="cat" value="Backend" />
                {" Backend"}
              </label>
              <label>
                <input type="checkbox" name="cat" value="Full-stack" />
                {" Full-stack"}
              </label>
              <label>
                <input type="checkbox" name="cat" value="Mobile" />
                {" Mobile"}
              </label>
              <label>
                <input type="checkbox" name="cat" value={"Data & AI"} />
                {" Data & AI"}
              </label>
              <label>
                <input type="checkbox" name="cat" value={"Cloud & DevOps"} />
                {" Cloud & DevOps"}
              </label>
              <label>
                <input type="checkbox" name="cat" value="QA" />
                {" QA"}
              </label>
            </div>
          </details>
          {" "}
          <details className="jb-acc">
            <summary>
              Seniority
              <i />
            </summary>
            <div>
              <label>
                <input type="checkbox" name="lvl" value="Mid-level" />
                {" Mid-level"}
              </label>
              <label>
                <input type="checkbox" name="lvl" value="Senior" />
                {" Senior"}
              </label>
              <label>
                <input type="checkbox" name="lvl" value="Lead" />
                {" Lead"}
              </label>
            </div>
          </details>
          {" "}
          <details className="jb-acc">
            <summary>
              Overlap with
              <i />
            </summary>
            <div>
              <label>
                <input type="checkbox" name="tz" value="CET" />
                {" Europe (CET)"}
              </label>
              <label>
                <input type="checkbox" name="tz" value="US" />
                {" US hours"}
              </label>
              <label>
                <input type="checkbox" name="tz" value="APAC" />
                {" APAC"}
              </label>
            </div>
          </details>
          {" "}
          <a className="jb-f-alert" href="#alerts">
            <b>
              🔔 Get job alerts
            </b>
            <small>
              New matching roles, by email.
            </small>
          </a>
          {" "}
        </aside>
        {" "}
        <div className="jb-main">
          {" "}
          <div className="jb-bar">
            <p id="jbShown" aria-live="polite" />
            <div className="jb-pills" id="jbPills" />
            <label className="jb-sort">
              Sort
              <select id="jbSort">
                <option value="new">{"Newest"}</option>
                <option value="rate">{"Highest rate"}</option>
              </select>
            </label>
          </div>
          {" "}
          <div className="jb-list" id="jbList" />
          {" "}
          <div className="jb-more">
            <button type="button" id="jbMore">
              Show more roles
            </button>
          </div>
          {" "}
          <div className="jb-empty" id="jbEmpty" hidden>
            <b>
              No roles match those filters.
            </b>
            <p>
              Clear a filter, or create your profile and we’ll match you as new roles open.
            </p>
            <a className="btn" href={"#"}>
              Create profile
            </a>
          </div>
          {" "}
          <p className="jb-note">
            Sample listings for this design preview. Client names are withheld until the first interview.
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
