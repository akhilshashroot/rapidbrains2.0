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
              What do you need to scale?
            </label>
            {" "}
            <textarea id="sfBrief" rows={2} placeholder="e.g. A second squad for our payments product" />
            {" "}
            <div className="sf-brief-ex">
              <button type="button">
                Platform team for reliability
              </button>
              <button type="button">
                Localise the product for Germany
              </button>
              <button type="button">
                AI assistant in the app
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
