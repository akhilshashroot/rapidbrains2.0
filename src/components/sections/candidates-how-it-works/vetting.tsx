export default function VettingSection() {
  return (
    <section className="content-section hw-vet" id="vetting">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hw-vet-box">
          {" "}
          <div className="hw-vet-head">
            <span className="eyebrow-small">
              VETTING IN DETAIL
            </span>
            <h2>
              {"Five stages. "}
              <span>
                About 4–5 hours of your time.
              </span>
            </h2>
            <p>
              Vetting checks the skills clients care about: real code, clear communication and good judgement. You only do it once.
            </p>
          </div>
          {" "}
          <div className="hw-bar" aria-hidden="true">
            <i style={{ flex: "8" }}>
              <span>
                Profile review
              </span>
            </i>
            <i style={{ flex: "10" }}>
              <span>
                Communication check
              </span>
            </i>
            <i style={{ flex: "34" }}>
              <span>
                Technical assessment
              </span>
            </i>
            <i style={{ flex: "24" }}>
              <span>
                Technical interview
              </span>
            </i>
            <i style={{ flex: "8" }}>
              <span>
                Final match review
              </span>
            </i>
          </div>
          {" "}
          <ol className="hw-vet-list">
            {" "}
            <li>
              <em>
                1
              </em>
              <div>
                <b>
                  Profile review
                </b>
                <p>
                  We check your experience, projects and references against your skills.
                </p>
              </div>
              <span>
                1 day
              </span>
            </li>
            {" "}
            <li>
              <em>
                2
              </em>
              <div>
                <b>
                  Communication check
                </b>
                <p>
                  A short call in English about your background and how you work remotely.
                </p>
              </div>
              <span>
                20 min
              </span>
            </li>
            {" "}
            <li>
              <em>
                3
              </em>
              <div>
                <b>
                  Technical assessment
                </b>
                <p>
                  A practical task in your stack, scored by senior practitioners.
                </p>
              </div>
              <span>
                1–2 hours
              </span>
            </li>
            {" "}
            <li>
              <em>
                4
              </em>
              <div>
                <b>
                  Technical interview
                </b>
                <p>
                  A live conversation with a senior engineer on design, code and trade-offs.
                </p>
              </div>
              <span>
                60 min
              </span>
            </li>
            {" "}
            <li>
              <em>
                5
              </em>
              <div>
                <b>
                  Final match review
                </b>
                <p>
                  Your talent partner reviews the results and adds you to the matching pool.
                </p>
              </div>
              <span>
                1 day
              </span>
            </li>
            {" "}
          </ol>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
