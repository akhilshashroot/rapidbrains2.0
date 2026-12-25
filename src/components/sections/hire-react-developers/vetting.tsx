/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function VettingSection() {
  return (
    <section className="rbh-sec" id="vetting">
      {" "}
      <div className="rbh-glow" />
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              HOW WE VET REACT.JS DEVELOPERS
            </span>
            <h2 className="rbh-h2">
              Not a React quiz.
              <br />
              <span>
                Real React.js work, reviewed.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            Every developer you meet has passed five stages built around how React.js is used in production.
          </p>
          {" "}
        </div>
        {" "}
        <div className="rbh-bignum rbh-rv">
          <strong>
            5
            <small>
              {" stages"}
            </small>
          </strong>
          <span>
            Of React.js vetting, reviewed by senior front-end engineers before you see a profile.
          </span>
        </div>
        {" "}
        <div className="rbh-vet">
          {" "}
          <div className="rbh-funnel">
            {" "}
            <div className="rbh-stage rbh-rv">
              <span className="rbh-stage-n">
                01
              </span>
              <div>
                <h3>
                  Profile and portfolio
                </h3>
                <p>
                  Shipped React.js apps, GitHub and references checked for real project depth.
                </p>
              </div>
              <em>
                EXPERIENCE
              </em>
            </div>
            {" "}
            <div className="rbh-stage rbh-rv">
              <span className="rbh-stage-n">
                02
              </span>
              <div>
                <h3>
                  React.js fundamentals
                </h3>
                <p>
                  Hooks, rendering, state, TypeScript and testing in a live technical screen.
                </p>
              </div>
              <em>
                CORE SKILLS
              </em>
            </div>
            {" "}
            <div className="rbh-stage rbh-rv">
              <span className="rbh-stage-n">
                03
              </span>
              <div>
                <h3>
                  Practical build
                </h3>
                <p>
                  A realistic feature with data fetching, forms and accessibility, reviewed line by line.
                </p>
              </div>
              <em>
                IN PRACTICE
              </em>
            </div>
            {" "}
            <div className="rbh-stage rbh-rv">
              <span className="rbh-stage-n">
                04
              </span>
              <div>
                <h3>
                  Architecture interview
                </h3>
                <p>
                  State strategy, Next.js rendering and performance trade-offs, for senior and lead roles.
                </p>
              </div>
              <em>
                DEPTH
              </em>
            </div>
            {" "}
            <div className="rbh-stage rbh-rv">
              <span className="rbh-stage-n">
                05
              </span>
              <div>
                <h3>
                  Remote readiness
                </h3>
                <p>
                  English, async writing, overlap commitment and background checks.
                </p>
              </div>
              <em>
                TEAM FIT
              </em>
            </div>
            {" "}
          </div>
          {" "}
          <div className="rbh-vetcard rbh-rv">
            {" "}
            <img src={asset("/assets/b873e1e6.jpg")} alt="Developer writing code on a laptop" loading="lazy" decoding="async" />
            {" "}
            <span className="rbh-kicker" style={{ color: "#e0e0e4" }}>
              HUMAN-REVIEWED, LENS AI-ASSISTED
            </span>
            {" "}
            <h3>
              Reviewed by engineers,
              <br />
              not scored by a bot.
            </h3>
            {" "}
            <p>
              Lens AI finds and ranks matches. A recruiter and a senior React.js engineer approve every profile we send.
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
