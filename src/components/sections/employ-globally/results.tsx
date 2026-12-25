/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function ResultsSection() {
  return (
    <section className="content-section hod-results" id="results">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          {" "}
          <div>
            <span className="eyebrow-small">
              RESULTS
            </span>
            <h2>
              {"Teams that hired abroad "}
              <span className="muted-word">
                without an entity.
              </span>
            </h2>
          </div>
          {" "}
          <div className="hod-car-nav">
            <button id="carPrev" aria-label="Previous">
              ←
            </button>
            <button id="carNext" aria-label="Next">
              →
            </button>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hod-car" id="car">
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=900&q=80"} alt="Distributed product team" loading="lazy" decoding="async" />
            <div>
              <small>
                SaaS · Germany → Portugal
              </small>
              <strong>
                6 days
              </strong>
              <p>
                from candidate offer to signed Portuguese contract.
              </p>
              <blockquote>
                “We hired our first engineer in Lisbon without a single trip to a notary.”
                <cite>
                  Head of People
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Modern office workspace" loading="lazy" decoding="async" />
            <div>
              <small>
                Fintech · UK → Poland
              </small>
              <strong>
                12 contractors
              </strong>
              <p>
                converted to compliant employees in one month.
              </p>
              <blockquote>
                “Our misclassification worry simply went away.”
                <cite>
                  COO
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1616587226157-48e49175ee20?auto=format&fit=crop&w=900&q=80"} alt="Developers working together" loading="lazy" decoding="async" />
            <div>
              <small>
                Healthtech · US → India
              </small>
              <strong>
                $0 setup fees
              </strong>
              <p>
                and one monthly invoice for a ten-person team.
              </p>
              <blockquote>
                “Budgeting became trivial: salary plus one flat fee.”
                <cite>
                  VP Finance
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1573496267526-08a69e46a409?auto=format&fit=crop&w=900&q=80"} alt="Team planning session" loading="lazy" decoding="async" />
            <div>
              <small>
                Retail tech · NL → Mexico
              </small>
              <strong>
                1st team
              </strong>
              <p>
                on the ground in a new market before opening an entity.
              </p>
              <blockquote>
                “We tested the market first and kept our options open.”
                <cite>
                  CEO
                </cite>
              </blockquote>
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
