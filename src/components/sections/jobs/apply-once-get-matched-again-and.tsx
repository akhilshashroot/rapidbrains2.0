import { href } from "@/lib/paths";

export default function ApplyOnceGetMatchedAgainAndSection() {
  return (
    <section className="content-section jb-steps">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              HOW APPLYING WORKS
            </span>
            <h2>
              {"Apply once. "}
              <span className="muted-word">
                Get matched again and again.
              </span>
            </h2>
          </div>
          <a className="hod-link" href={href("/candidates/how-it-works/")}>
            See the full process
          </a>
        </div>
        {" "}
        <ol className="jb-step-row">
          {" "}
          <li>
            <em>
              01
            </em>
            <b>
              Apply in 5 minutes
            </b>
            <p>
              Pick a role and share your CV or LinkedIn. No cover letter needed.
            </p>
          </li>
          {" "}
          <li>
            <em>
              02
            </em>
            <b>
              Get vetted once
            </b>
            <p>
              Skills test and interviews, about 5–10 days. Your result counts for every future role.
            </p>
          </li>
          {" "}
          <li>
            <em>
              03
            </em>
            <b>
              Meet the client
            </b>
            <p>
              We introduce you with your vetting notes, so interviews focus on the work.
            </p>
          </li>
          {" "}
          <li>
            <em>
              04
            </em>
            <b>
              Start and get paid
            </b>
            <p>
              Contract, payroll and compliance handled by us. You focus on the work.
            </p>
          </li>
          {" "}
        </ol>
        {" "}
      </div>
      {" "}
    </section>
  );
}
