/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function CommerceTeamsThatShippedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Commerce teams that shipped "}
              <span className="muted-word">
                faster.
              </span>
            </h2>
          </div>
          <p>
            Illustrative stories for this preview; replace with approved client stories.
          </p>
        </div>
        {" "}
        <div className="sf-story-grid">
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=900&q=80"} alt="Commerce team at work" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Fashion retail · Headless
              </span>
              <h3>
                Headless storefront before peak
              </h3>
              <p>
                A commerce squad launched a Next.js storefront in time for the holiday season.
              </p>
              <dl>
                <div>
                  <dt>
                    Load time
                  </dt>
                  <dd>
                    −48%
                  </dd>
                </div>
                <div>
                  <dt>
                    Conversion
                  </dt>
                  <dd>
                    +18%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Team reviewing a launch plan" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Home goods · Replatform
              </span>
              <h3>
                Magento to Shopify Plus in 14 weeks
              </h3>
              <p>
                Platform and integration engineers moved catalogue, orders and SEO without losing traffic.
              </p>
              <dl>
                <div>
                  <dt>
                    To go-live
                  </dt>
                  <dd>
                    14 wks
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −63%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Engineers reviewing search results" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Marketplace · Search
              </span>
              <h3>
                Search that finds what people want
              </h3>
              <p>
                Search engineers rebuilt ranking and added AI-assisted queries.
              </p>
              <dl>
                <div>
                  <dt>
                    Zero-result searches
                  </dt>
                  <dd>
                    −60%
                  </dd>
                </div>
                <div>
                  <dt>
                    Revenue per visit
                  </dt>
                  <dd>
                    +11%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
