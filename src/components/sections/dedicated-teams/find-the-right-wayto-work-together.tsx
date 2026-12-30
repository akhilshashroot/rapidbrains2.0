import { href } from "@/lib/paths";

export default function FindTheRightWaytoWorkTogetherSection() {
  return (
    <section className="content-section hod-others">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-split-head">
          <div>
            <h2>
              Find the right way
              <br />
              to work together.
            </h2>
            <p>
              Flexible engagement models for every stage of growth.
            </p>
          </div>
          <p className="hod-split-aside">
            From one specialist to a fully managed global team.
          </p>
        </div>
        {" "}
        <div className="hod-other-grid">
          {" "}
          <a className="hod-other" href="#">
            <small>
              Solutions
            </small>
            <h3>
              Hire on Demand
            </h3>
            <p>
              Contract developers and technology professionals, onboarded 24 hours after your brief.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
          <a className="hod-other" href={href("/hire-permanently/")}>
            <small>
              Solutions
            </small>
            <h3>
              Hire Permanently
            </h3>
            <p>
              Permanent recruitment for specialist and leadership roles.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
          <a className="hod-other" href={href("/employ-globally/")}>
            <small>
              Solutions
            </small>
            <h3>
              Employ Globally
            </h3>
            <p>
              EOR, global payroll and compliant employment, no entity needed.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
          <a className="hod-other" href="#">
            <small>
              Solutions
            </small>
            <h3>
              Domain Experts for AI
            </h3>
            <p>
              Vetted doctors, lawyers and specialists for RLHF, red-teaming and model evaluation.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
