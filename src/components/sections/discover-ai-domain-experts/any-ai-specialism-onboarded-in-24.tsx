import { href } from "@/lib/paths";

export default function AnyAiSpecialismOnboardedIn24Section() {
  return (
    <section className="content-section dc-how">
      {" "}
      <div className="wrap">
        {" "}
        <div className="dc-how-box">
          {" "}
          <div className="dc-how-copy">
            <h2>
              {"Any AI specialism, "}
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
                Describe the use case, data and target.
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
                Specialists with shipped AI work.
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
                Contract, NDA and data access agreed.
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
