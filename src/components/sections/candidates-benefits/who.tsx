import { href } from "@/lib/paths";

export default function WhoSection() {
  return (
    <section className="content-section bn-who" id="who">
      {" "}
      <div className="wrap bn-who-grid">
        {" "}
        <div>
          {" "}
          <span className="eyebrow-small">
            WHO IT’S FOR
          </span>
          {" "}
          <h2>
            {"You’re a good fit "}
            <span className="muted-word">
              if you have…
            </span>
          </h2>
          {" "}
          <ul className="bn-check">
            {" "}
            <li>
              <b>
                3+ years of commercial experience
              </b>
              <span>
                In the skill or role you apply for.
              </span>
            </li>
            {" "}
            <li>
              <b>
                Good written and spoken English
              </b>
              <span>
                You can explain your work clearly to a client team.
              </span>
            </li>
            {" "}
            <li>
              <b>
                A reliable remote setup
              </b>
              <span>
                Stable internet, a quiet place to work and your own laptop.
              </span>
            </li>
            {" "}
            <li>
              <b>
                Availability to start
              </b>
              <span>
                Full-time, part-time or hourly, within a few weeks.
              </span>
            </li>
            {" "}
          </ul>
          {" "}
        </div>
        {" "}
        <div className="bn-roles">
          {" "}
          <h3>
            Roles we place most
          </h3>
          {" "}
          <div>
            <small>
              Engineering
            </small>
            <p>
              Frontend · Backend · Full-stack · Mobile · QA
            </p>
          </div>
          {" "}
          <div>
            <small>
              {"Cloud & data"}
            </small>
            <p>
              DevOps · SRE · Data engineering · Analytics
            </p>
          </div>
          {" "}
          <div>
            <small>
              AI
            </small>
            <p>
              AI / LLM engineering · ML · MLOps · AI domain experts
            </p>
          </div>
          {" "}
          <div>
            <small>
              {"Product & leadership"}
            </small>
            <p>
              Product design · Product management · Engineering managers
            </p>
          </div>
          {" "}
          <a className="hod-link" href={href("/jobs/#skills")}>
            See jobs by skill
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
