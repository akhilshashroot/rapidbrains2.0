import type { CSSProperties } from "react";

export default function ScreeningSection() {
  return (
    <section className="content-section lx-sec" id="screening">
      {" "}
      <div className="wrap lx-two">
        {" "}
        <div className="lx-copy">
          {" "}
          <span className="lx-tag">
            AI screening interview
          </span>
          {" "}
          <h2>
            {"Screened before "}
            <span className="muted-word">
              they reach your calendar.
            </span>
          </h2>
          {" "}
          <p>
            For AI candidate screening, Lens writes five role-specific questions from your job description, each with what a strong answer sounds like. An AI voice interviewer then runs the first-round screen at a time the candidate chooses, and returns the transcript, summary and scorecard.
          </p>
          {" "}
          <ul className="lx-points">
            {" "}
            <li>
              <b>
                Candidates book their own slot.
              </b>
              {" Interview now or schedule later from a private link."}
            </li>
            {" "}
            <li>
              <b>
                Same questions, fair comparison.
              </b>
              {" Every candidate answers the same role-specific set."}
            </li>
            {" "}
            <li>
              <b>
                Recruiters review every result.
              </b>
              {" The AI screens; people decide."}
            </li>
            {" "}
          </ul>
          {" "}
        </div>
        {" "}
        <div className="lx-demo lx-call">
          {" "}
          <div className="lx-call-head">
            <span className="lx-wave" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <div>
              <b>
                Screening call · DevOps Engineer
              </b>
              <small>
                Sample transcript
              </small>
            </div>
            <span className="lx-rec">
              ● Live
            </span>
          </div>
          {" "}
          <div className="lx-transcript" id="lxTranscript" />
          {" "}
          <div className="lx-card" id="lxCard">
            {" "}
            <div className="lx-card-h">
              <b>
                Scorecard
              </b>
              <span>
                Recruiter review pending
              </span>
            </div>
            {" "}
            <div className="lx-card-rows">
              {" "}
              <div>
                <span>
                  Kubernetes
                </span>
                <i style={{ "--w": "90%" } as CSSProperties} />
                <b>
                  Strong
                </b>
              </div>
              {" "}
              <div>
                <span>
                  CI/CD
                </span>
                <i style={{ "--w": "80%" } as CSSProperties} />
                <b>
                  Strong
                </b>
              </div>
              {" "}
              <div>
                <span>
                  Terraform
                </span>
                <i style={{ "--w": "60%" } as CSSProperties} />
                <b>
                  Good
                </b>
              </div>
              {" "}
              <div>
                <span>
                  Communication
                </span>
                <i style={{ "--w": "85%" } as CSSProperties} />
                <b>
                  Clear
                </b>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <button className="lx-replay" type="button" id="lxReplay">
            Replay
          </button>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
