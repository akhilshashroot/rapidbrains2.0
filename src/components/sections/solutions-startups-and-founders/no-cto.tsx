/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function NoCtoSection() {
  return (
    <section className="content-section sf-cto" id="no-cto">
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
              No CTO yet?
            </span>
            {" "}
            <h2>
              {"Describe your idea. "}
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
            <textarea id="sfBrief" rows={2} placeholder="e.g. A fitness app with AI coaching" />
            {" "}
            <div className="sf-brief-ex">
              <button type="button">
                SaaS dashboard for restaurants
              </button>
              <button type="button">
                Fintech app with payments
              </button>
              <button type="button">
                AI support chatbot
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
