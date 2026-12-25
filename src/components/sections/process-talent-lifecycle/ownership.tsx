export default function OwnershipSection() {
  return (
    <section className="rbh-sec" id="ownership">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              WHO DOES WHAT
            </span>
            <h2 className="rbh-h2">
              Fully managed,
              <br />
              <span>
                or shared with your team.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            Choose how much your own team takes on. RapidBrains tracks every step to completion either way.
          </p>
          {" "}
        </div>
        {" "}
        <div className="pc-choice">
          {" "}
          <article className="pc-choice-card rbh-rv">
            {" "}
            <h3>
              RapidBrains managed
            </h3>
            {" "}
            <p>
              We coordinate and run each step end to end.
            </p>
            {" "}
            <h4>
              Your team
            </h4>
            {" "}
            <ul>
              <li>
                Signs off the brief
              </li>
              <li>
                Interviews the shortlist and chooses
              </li>
              <li>
                Approves timesheets and joins reviews
              </li>
            </ul>
            {" "}
            <div className="pc-choice-best">
              <small>
                BEST FOR
              </small>
              Teams without HR or operations in the hiring country.
            </div>
            {" "}
          </article>
          {" "}
          <article className="pc-choice-card pc-choice-card--alt rbh-rv">
            {" "}
            <h3>
              Client-assisted
            </h3>
            {" "}
            <p>
              Responsibilities are shared with your team.
            </p>
            {" "}
            <h4>
              Your team
            </h4>
            {" "}
            <ul>
              <li>
                Adds referrals, test tasks or interview rounds
              </li>
              <li>
                Sets up accounts and system access
              </li>
              <li>
                Approves leave and revokes access at exit
              </li>
            </ul>
            {" "}
            <div className="pc-choice-best">
              <small>
                BEST FOR
              </small>
              Teams with HR, IT and hiring processes they want to keep.
            </div>
            {" "}
          </article>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
