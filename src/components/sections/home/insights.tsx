import { href } from "@/lib/paths";

export default function InsightsSection() {
  return (
    <section className="content-section" id="insights">
      {" "}
      <div className="wrap">
        {" "}
        <div className="content-heading">
          <h2>
            Insights
          </h2>
          <p>
            Explore practical hiring insights, customer stories and guides from RapidBrains.
          </p>
        </div>
        {" "}
        <div className="content-tabs" id="insightTabs">
          <button className="content-tab active" data-insight="blogs">
            Blogs
          </button>
          <button className="content-tab" data-insight="cases">
            Case Studies
          </button>
          <button className="content-tab" data-insight="guides">
            Guides
          </button>
        </div>
        {" "}
        <div className="case-grid" id="insightCards">
          {" "}
          <article className="case-card" data-insight-card="blogs">
            <div className="case-image case-image-one" />
            <div className="case-content">
              <div className="case-client">
                {"NORTHSTAR "}
                <span>
                  Illustrative client
                </span>
              </div>
              <h3>
                Building a product engineering pod without slowing the roadmap.
              </h3>
              <p>
                A growing SaaS team adds backend, frontend and DevOps capacity through a coordinated shortlist and flexible engagement.
              </p>
            </div>
          </article>
          {" "}
          <article className="case-card" data-insight-card="cases">
            <div className="case-image case-image-two" />
            <div className="case-content">
              <div className="case-client">
                {"VERTEX LABS "}
                <span>
                  Illustrative client
                </span>
              </div>
              <h3>
                Adding specialist AI capability for a critical launch.
              </h3>
              <p>
                Specialist machine learning and data talent support an accelerated product milestone.
              </p>
            </div>
          </article>
          {" "}
          <article className="case-card" data-insight-card="guides">
            <div className="case-image case-image-three" />
            <div className="case-content">
              <div className="case-client">
                {"FORMA DIGITAL "}
                <span>
                  Illustrative client
                </span>
              </div>
              <h3>
                Extending a distributed team into a new market.
              </h3>
              <p>
                Hiring and workforce administration are coordinated to help a digital studio scale with confidence.
              </p>
            </div>
          </article>
          {" "}
        </div>
        {" "}
        <div style={{ display: "flex", justifyContent: "center", marginTop: "clamp(44px,4vw,80px)" }}>
          <a className="btn" href={href("/insights/")} style={{ textDecoration: "none" }}>
            Explore Insights
          </a>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
