import { href } from "@/lib/paths";

export default function HowSection() {
  return (
    <section className="content-section dc-how" id="how">
      {" "}
      <div className="wrap">
        {" "}
        <div className="dc-how-box">
          {" "}
          <div className="dc-how-copy">
            <h2>
              {"Any technology, "}
              <span className="muted-word">
                onboarded in 24 hours.
              </span>
            </h2>
            <a className="hod-link" href={href("/hire-on-demand/")}>
              See how Hire on Demand works
            </a>
          </div>
          {" "}
          <ol className="dc-how-steps">
            {" "}
            <li>
              <em>
                Hour 0
              </em>
              <b>
                Brief
              </b>
              <p>
                Tell LENS the stack, seniority and hours.
              </p>
            </li>
            {" "}
            <li>
              <em>
                Hour 2
              </em>
              <b>
                Matched
              </b>
              <p>
                Pre-vetted, available profiles with rates.
              </p>
            </li>
            {" "}
            <li>
              <em>
                Hour 24
              </em>
              <b>
                Onboarded
              </b>
              <p>
                Contract, NDA and access set up.
              </p>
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
