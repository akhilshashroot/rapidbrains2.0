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
              {"Any expert domain, "}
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
                Share the domain, task type and volume.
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
                Experts with verified credentials.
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
                Guidelines, NDA and tool access set up.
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
