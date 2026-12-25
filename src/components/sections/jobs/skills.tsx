export default function SkillsSection() {
  return (
    <section className="content-section sk-trend" id="skills">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              IN DEMAND NOW
            </span>
            <h2>
              {"Most requested "}
              <span className="muted-word">
                skills this month.
              </span>
            </h2>
          </div>
          <p>
            Pick a skill to see its open roles in the list above.
          </p>
        </div>
        {" "}
        <div className="sk-trend-grid">
          <button type="button" className="sk-t" data-q="React.js">
            <div className="sk-t-top">
              <b>
                React.js
              </b>
              <span>
                24 open roles
              </span>
            </div>
            <small>
              Typical pay
            </small>
            <strong>
              $14–32/hr
            </strong>
            <div className="sk-demand">
              <i style={{ width: "92%" }} />
            </div>
            <small>
              Demand very high
            </small>
          </button>
          <button type="button" className="sk-t" data-q="Python">
            <div className="sk-t-top">
              <b>
                Python
              </b>
              <span>
                22 open roles
              </span>
            </div>
            <small>
              Typical pay
            </small>
            <strong>
              $15–34/hr
            </strong>
            <div className="sk-demand">
              <i style={{ width: "88%" }} />
            </div>
            <small>
              Demand high
            </small>
          </button>
          <button type="button" className="sk-t" data-q="AI">
            <div className="sk-t-top">
              <b>
                AI / LLM
              </b>
              <span>
                14 open roles
              </span>
            </div>
            <small>
              Typical pay
            </small>
            <strong>
              $22–50/hr
            </strong>
            <div className="sk-demand">
              <i style={{ width: "97%" }} />
            </div>
            <small>
              Demand very high
            </small>
          </button>
          <button type="button" className="sk-t" data-q="Node.js">
            <div className="sk-t-top">
              <b>
                Node.js
              </b>
              <span>
                19 open roles
              </span>
            </div>
            <small>
              Typical pay
            </small>
            <strong>
              $15–33/hr
            </strong>
            <div className="sk-demand">
              <i style={{ width: "80%" }} />
            </div>
            <small>
              Demand high
            </small>
          </button>
          <button type="button" className="sk-t" data-q="AWS">
            <div className="sk-t-top">
              <b>
                AWS
              </b>
              <span>
                16 open roles
              </span>
            </div>
            <small>
              Typical pay
            </small>
            <strong>
              $18–38/hr
            </strong>
            <div className="sk-demand">
              <i style={{ width: "76%" }} />
            </div>
            <small>
              Demand high
            </small>
          </button>
          <button type="button" className="sk-t" data-q="Java">
            <div className="sk-t-top">
              <b>
                Java
              </b>
              <span>
                17 open roles
              </span>
            </div>
            <small>
              Typical pay
            </small>
            <strong>
              $16–35/hr
            </strong>
            <div className="sk-demand">
              <i style={{ width: "72%" }} />
            </div>
            <small>
              Demand high
            </small>
          </button>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
