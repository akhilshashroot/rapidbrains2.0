import { href } from "@/lib/paths";

export default function AnyRoleOnboardedIn24HoursSection() {
  return (
    <section className="content-section dc-how">
      {" "}
      <div className="wrap">
        {" "}
        <div className="dc-how-box">
          {" "}
          <div className="dc-how-copy">
            <h2>
              {"Any role, "}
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
                Tell LENS the role, level and team setup.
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
                Role-vetted profiles with rates.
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
                Contract, NDA and tool access ready.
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
