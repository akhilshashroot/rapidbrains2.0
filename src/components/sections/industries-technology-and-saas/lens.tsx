/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function LensSection() {
  return (
    <section className="content-section sf-cto" id="lens">
      {" "}
      <div className="wrap">
        {" "}
        <div className="sf-lens">
          {" "}
          <img src={"https://images.unsplash.com/photo-1669633760258-186e9dee81e7?auto=format&fit=crop&w=1800&q=80"} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
          {" "}
          <div className="sf-lens-copy">
            {" "}
            <span className="sf-eyebrow">
              LENS team match
            </span>
            {" "}
            <h2>
              {"Describe it. "}
              <span className="muted-word">
                Get the team.
              </span>
            </h2>
            {" "}
            <p>
              One line in, a suggested team and budget out.
            </p>
            {" "}
          </div>
          {" "}
          <div className="sf-brief">
            {" "}
            <label htmlFor="sfBrief">
              What are you building?
            </label>
            {" "}
            <textarea id="sfBrief" rows={2} placeholder="e.g. Add an AI copilot to our dashboard" />
            {" "}
            <div className="sf-brief-ex">
              <button type="button">
                B2B SaaS with SSO and billing
              </button>
              <button type="button">
                AI search, production scale
              </button>
              <button type="button">
                Monolith to AWS, SOC 2 ready
              </button>
            </div>
            {" "}
            <div id="sfBriefOut" />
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
