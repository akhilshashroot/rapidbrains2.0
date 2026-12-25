/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function ModelsSection() {
  return (
    <section className="rbh-sec rbh-sec--soft" id="models">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              HIRING MODELS
            </span>
            <h2 className="rbh-h2">
              Five ways to hire
              <br />
              <span>
                React.js developers.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            Start with the model that fits today, and switch later without re-hiring.
          </p>
          {" "}
        </div>
        {" "}
        <div className="rbh-accord rbh-rv" id="modelAccord">
          {" "}
          <button type="button" className="rbh-acc on" aria-expanded="true">
            <img src={asset("/assets/41d00333.jpg")} alt="Developers working together at their desks" loading="lazy" decoding="async" />
            <div className="rbh-acc-in">
              <span className="rbh-acc-tag">
                HIRE ON DEMAND
              </span>
              <h3>
                Contract React.js developer
              </h3>
              <div className="rbh-acc-more">
                <p>
                  A full-time, hourly contract for a bounded gap: a migration, a launch or a performance push. Billed monthly, cancel with notice.
                </p>
                <ul>
                  <li>
                    Starts in 48–72 hours
                  </li>
                  <li>
                    Monthly billing
                  </li>
                  <li>
                    Convert to full-time later
                  </li>
                </ul>
              </div>
            </div>
          </button>
          {" "}
          <button type="button" className="rbh-acc" aria-expanded="false">
            <img src={asset("/assets/f1a55e8a.jpg")} alt="Team collaborating around laptops" loading="lazy" decoding="async" />
            <div className="rbh-acc-in">
              <span className="rbh-acc-tag">
                FLEXIBLE HOURS
              </span>
              <h3>
                Part-time React.js developer
              </h3>
              <div className="rbh-acc-more">
                <p>
                  {"Around 20 hours a week for maintenance, a design system or an MVP that doesn't need a full-timer yet."}
                </p>
                <ul>
                  <li>
                    20 hrs a week
                  </li>
                  <li>
                    Scale hours up anytime
                  </li>
                </ul>
              </div>
            </div>
          </button>
          {" "}
          <button type="button" className="rbh-acc" aria-expanded="false">
            <img src={asset("/assets/5b18e465.jpg")} alt="Team celebrating a milestone" loading="lazy" decoding="async" />
            <div className="rbh-acc-in">
              <span className="rbh-acc-tag">
                DEDICATED TEAMS
              </span>
              <h3>
                Dedicated React.js team
              </h3>
              <div className="rbh-acc-more">
                <p>
                  React.js developers plus back-end, QA or a tech lead, assembled for your roadmap and managed by you.
                </p>
                <ul>
                  <li>
                    2–15+ engineers
                  </li>
                  <li>
                    One invoice
                  </li>
                  <li>
                    Scale up or down
                  </li>
                </ul>
              </div>
            </div>
          </button>
          {" "}
          <button type="button" className="rbh-acc" aria-expanded="false">
            <img src={asset("/assets/9fd3f7ed.jpg")} alt="Hands joined together across a table" loading="lazy" decoding="async" />
            <div className="rbh-acc-in">
              <span className="rbh-acc-tag">
                EMPLOY GLOBALLY
              </span>
              <h3>
                Full-time via EOR
              </h3>
              <div className="rbh-acc-more">
                <p>
                  A full-time React.js engineer employed through our Employer of Record, with local contracts, payroll and benefits. No entity needed.
                </p>
                <ul>
                  <li>
                    85+ countries
                  </li>
                  <li>
                    Local benefits
                  </li>
                  <li>
                    Fully compliant
                  </li>
                </ul>
              </div>
            </div>
          </button>
          {" "}
          <button type="button" className="rbh-acc" aria-expanded="false">
            <img src={asset("/assets/c5c21ace.jpg")} alt="Modern office corridor" loading="lazy" decoding="async" />
            <div className="rbh-acc-in">
              <span className="rbh-acc-tag">
                HIRE PERMANENTLY
              </span>
              <h3>
                Permanent hire
              </h3>
              <div className="rbh-acc-more">
                <p>
                  Hire a React.js lead directly onto your payroll, sourced and vetted by us, for roles you want in-house for good.
                </p>
                <ul>
                  <li>
                    One-off placement fee
                  </li>
                  <li>
                    Leadership roles
                  </li>
                </ul>
              </div>
            </div>
          </button>
          {" "}
        </div>
        {" "}
        <div className="rbh-models-foot rbh-rv">
          <span>
            <b>
              Not sure which model?
            </b>
            {" Many teams start with a contract developer and move them to full-time via EOR once the fit is proven."}
          </span>
          <a className="rbh-btn rbh-btn--sm" href="#callback">
            Talk to our team
          </a>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
