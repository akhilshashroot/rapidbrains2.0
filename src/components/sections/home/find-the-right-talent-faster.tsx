/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function FindTheRightTalentFasterSection() {
  return (
    <section className="rb-hg rb-hg-none hero">
      {" "}
      <h1>
        Find the Right Talent.
        <br />
        <span>
          Faster.
        </span>
      </h1>
      {" "}
      <p className="hero-copy">
        RapidBrains is an all-in-one talent platform to find, hire, and scale with the world’s top talent in 24 hours.
        <br />
        Hire remote tech talent and build global engineering teams, from sourcing and vetting to onboarding and ongoing support.
      </p>
      {" "}
      <a className="btn" href="#contact">
        Book a Meeting
      </a>
      {" "}
      <div className="hero-stats" aria-label="RapidBrains in numbers">
        <div className="hero-stats-row">
          <div className="hero-stat">
            <strong>
              500
              <small>
                k+
              </small>
            </strong>
            <span>
              Vetted Talent
            </span>
          </div>
          <div className="hero-stat">
            <strong>
              1.5
              <small>
                k+
              </small>
            </strong>
            <span>
              Clients
            </span>
          </div>
          <div className="hero-stat">
            <strong>
              85
              <small>
                +
              </small>
            </strong>
            <span>
              Countries served
            </span>
          </div>
          <div className="hero-stat">
            <strong>
              18
              <small>
                +
              </small>
            </strong>
            <span>
              Years in the industry
            </span>
          </div>
          <div className="hero-stat">
            <strong>
              82
              <small>
                %
              </small>
            </strong>
            <span>
              Hire Success Rate
            </span>
          </div>
        </div>
      </div>
      {" "}
      <div className="hero-visual" data-comment-anchor="8f8ae93d2f-div">
        {" "}
        <div className="hero-image">
          {" "}
          <img src={asset("/assets/3206999b.jpg")} alt="Misty mountain valley under a purple and orange sunset sky" fetchPriority="high" decoding="async" />
          {" "}
          <div className="prompt-card">
            {" "}
            <div className="prompt-title">
              Search Talent with Lens IQ
            </div>
            <input className="prompt-input" id="heroPrompt" type="text" placeholder="Find a senior AI/ML developer for our product team." aria-label="Describe the talent you need" />
            {" "}
            <div className="prompt-bottom">
              <span>
                + Add skills, experience or project details
              </span>
              <button type="button" className="prompt-action" id="heroPromptGo" aria-label="Search talent">
                ↑
              </button>
            </div>
            {" "}
          </div>
          {" "}
          <div className="hero-note">
            Review matched talent, costs and availability before you hire
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
