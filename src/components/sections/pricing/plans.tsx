import { href } from "@/lib/paths";

export default function PlansSection() {
  return (
    <section className="rbh-sec" id="plans">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              PLANS
            </span>
            <h2 className="rbh-h2">
              Four ways to hire.
              <br />
              <span>
                One clear price each.
              </span>
            </h2>
          </div>
          {" "}
        </div>
        {" "}
        <div className="pr-region rbh-rv">
          <span>
            Talent based in
          </span>
          <div className="pr-rg" id="prRegion">
            <button type="button" data-r="all" className="on">
              All regions
            </button>
            <button type="button" data-r="de">
              Germany
            </button>
            <button type="button" data-r="uk">
              UK
            </button>
            <button type="button" data-r="ee">
              Eastern Europe
            </button>
            <button type="button" data-r="us">
              United States
            </button>
            <button type="button" data-r="latam">
              LATAM
            </button>
            <button type="button" data-r="in">
              India
            </button>
            <button type="button" data-r="sea">
              SE Asia
            </button>
            <button type="button" data-r="mena">
              MENA
            </button>
          </div>
        </div>
        {" "}
        <div className="pr-cards">
          <article className="pr-card rbh-rv" data-k="contract">
            {" "}
            <h3>
              Contract talent
            </h3>
            <p className="pr-d">
              Vetted professionals on a flexible monthly contract.
            </p>
            {" "}
            <div className="pr-price">
              <small>
                Starts From
              </small>
              <strong>
                $25
              </strong>
              <span>
                /hr
              </span>
            </div>
            {" "}
            <p className="pr-note">
              All-inclusive rate, billed monthly
            </p>
            {" "}
            <ul>
              <li>
                Onboarded 24 hours after your brief
              </li>
              <li>
                Payroll, contracts and compliance
              </li>
              <li>
                Free replacement
              </li>
              <li>
                No placement fee
              </li>
            </ul>
            {" "}
            <a className="rbh-btn rbh-btn--ghost" href={href("/hire-on-demand/")}>
              Hire contract talent
            </a>
            {" "}
          </article>
          <article className="pr-card pr-card--pop rbh-rv" data-k="teams">
            <span className="pr-pop">
              Popular for scale-ups
            </span>
            {" "}
            <h3>
              Dedicated teams
            </h3>
            <p className="pr-d">
              A full team that works only on your product.
            </p>
            {" "}
            <div className="pr-price">
              <small>
                From
              </small>
              <strong>
                $3,999
              </strong>
              <span>
                /tech/month
              </span>
            </div>
            {" "}
            <p className="pr-note">
              Teams of three or more, billed monthly
            </p>
            {" "}
            <ul>
              <li>
                {"Team shortlist in "}
                <mark className="ph" title="Sample data, confirm before launch">
                  3–5 days
                </mark>
              </li>
              <li>
                Account manager for your team
              </li>
              <li>
                Scale up or down monthly
              </li>
              <li>
                One consolidated invoice
              </li>
            </ul>
            {" "}
            <a className="rbh-btn" href={href("/dedicated-teams/")}>
              Build a dedicated team
            </a>
            {" "}
          </article>
          <article className="pr-card rbh-rv" data-k="permanent">
            {" "}
            <h3>
              Permanent hiring
            </h3>
            <p className="pr-d">
              Full-time employees on your own payroll.
            </p>
            {" "}
            <div className="pr-price">
              <small>
                One-time
              </small>
              <strong>
                9%
              </strong>
              <span>
                of annual gross base salary
              </span>
            </div>
            {" "}
            <p className="pr-note">
              {"Of the hire's annual gross base salary, paid on hire"}
            </p>
            {" "}
            <ul>
              <li>
                Search, screening and assessment
              </li>
              <li>
                Interview and offer support
              </li>
              <li>
                <mark className="ph" title="Sample data, confirm before launch">
                  90-day
                </mark>
                {" replacement guarantee"}
              </li>
              <li>
                Pay only when you hire
              </li>
            </ul>
            {" "}
            <a className="rbh-btn rbh-btn--ghost" href={href("/hire-permanently/")}>
              Hire permanently
            </a>
            {" "}
          </article>
          <article className="pr-card rbh-rv" data-k="eor">
            {" "}
            <h3>
              Employer of Record
            </h3>
            <p className="pr-d">
              Employ people you already chose, in 85+ countries.
            </p>
            {" "}
            <div className="pr-price">
              <small>
                From
              </small>
              <strong>
                <mark className="ph" title="Sample data, confirm before launch">
                  $199
                </mark>
              </strong>
              <span>
                /mo
              </span>
            </div>
            {" "}
            <p className="pr-note">
              Flat fee per employee
            </p>
            {" "}
            <ul>
              <li>
                Local contracts and onboarding
              </li>
              <li>
                Payroll, taxes and benefits
              </li>
              <li>
                Compliance in 85+ countries
              </li>
              <li>
                No local entity needed
              </li>
              <li>
                Starts from 10 employees
              </li>
            </ul>
            {" "}
            <a className="rbh-btn rbh-btn--ghost" href={href("/employ-globally/")}>
              Employ globally
            </a>
            {" "}
          </article>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
