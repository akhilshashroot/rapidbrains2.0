import { href } from "@/lib/paths";

export default function HowSection() {
  return (
    <section className="content-section bn-how" id="how">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              HOW IT WORKS
            </span>
            <h2>
              {"From profile to first project "}
              <span className="muted-word">
                in four steps.
              </span>
            </h2>
          </div>
          <a className="hod-link" href={href("/candidates/how-it-works/")}>
            See the full process
          </a>
        </div>
        {" "}
        <ol className="bn-steps">
          {" "}
          <li>
            <em>
              1
            </em>
            <div>
              <b>
                Create your profile
              </b>
              <p>
                Add your skills, experience, rate and availability. About 10 minutes.
              </p>
            </div>
          </li>
          {" "}
          <li>
            <em>
              2
            </em>
            <div>
              <b>
                Get vetted
              </b>
              <p>
                A skills test and two short interviews, usually within 5–10 days.
              </p>
            </div>
          </li>
          {" "}
          <li>
            <em>
              3
            </em>
            <div>
              <b>
                Get matched
              </b>
              <p>
                We introduce you to clients whose roles fit your profile.
              </p>
            </div>
          </li>
          {" "}
          <li>
            <em>
              4
            </em>
            <div>
              <b>
                Start working
              </b>
              <p>
                We handle the contract and pay. Your talent partner stays in touch.
              </p>
            </div>
          </li>
          {" "}
        </ol>
        {" "}
      </div>
      {" "}
    </section>
  );
}
