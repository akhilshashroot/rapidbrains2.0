/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function FoundersWhoMovedFasterSection() {
  return (
    <section className="content-section sf-stories">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Founders who moved "}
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
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Founding team at work" fetchPriority="high" decoding="async" />
            <div>
              <span className="sf-tag">
                Seed · Fintech
              </span>
              <h3>
                MVP live in 9 weeks
              </h3>
              <p>
                A tech lead and two full-stack engineers, onboarded in 24 hours, shipped a payments MVP ahead of the seed close.
              </p>
              <dl>
                <div>
                  <dt>
                    First hire
                  </dt>
                  <dd>
                    22 h
                  </dd>
                </div>
                <div>
                  <dt>
                    Runway gained
                  </dt>
                  <dd>
                    +8 mo
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1681949215173-fe0d15c790c1?auto=format&fit=crop&w=900&q=80"} alt="Product team planning" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Pre-seed · AI
              </span>
              <h3>
                Non-technical founder, first AI product
              </h3>
              <p>
                A fractional CTO and an AI engineer turned an idea into a working pilot with three paying customers.
              </p>
              <dl>
                <div>
                  <dt>
                    Team
                  </dt>
                  <dd>
                    2 people
                  </dd>
                </div>
                <div>
                  <dt>
                    Cost vs local
                  </dt>
                  <dd>
                    −74%
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          {" "}
          <article className="sf-story">
            <img src={"https://images.unsplash.com/photo-1630673265211-8f8aca42fd5e?auto=format&fit=crop&w=900&q=80"} alt="Startup office" loading="lazy" decoding="async" />
            <div>
              <span className="sf-tag">
                Series A · SaaS
              </span>
              <h3>
                From 3 to 12 engineers in a quarter
              </h3>
              <p>
                After a Series A, a dedicated team with its own lead doubled release speed without a recruiting cycle.
              </p>
              <dl>
                <div>
                  <dt>
                    Team
                  </dt>
                  <dd>
                    12 people
                  </dd>
                </div>
                <div>
                  <dt>
                    Release speed
                  </dt>
                  <dd>
                    2×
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
