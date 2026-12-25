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
              {"Teams that hired "}
              <span className="muted-word">
                for the long term.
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
                SaaS scale-up · Leadership
              </small>
              <strong>
                5 weeks
              </strong>
              <p>
                from brief to an accepted Engineering Manager offer.
              </p>
              <blockquote>
                “The shortlist was better than six months of our own search.”
                <cite>
                  CTO
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Modern office workspace" loading="lazy" decoding="async" />
            <div>
              <small>
                Fintech · Platform
              </small>
              <strong>
                €27k saved
              </strong>
              <p>
                in fees versus the agency quote for three senior hires.
              </p>
              <blockquote>
                “Same quality, a fraction of the fee.”
                <cite>
                  VP Engineering
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1616587226157-48e49175ee20?auto=format&fit=crop&w=900&q=80"} alt="Developers working together" loading="lazy" decoding="async" />
            <div>
              <small>
                Healthtech · Data
              </small>
              <strong>
                4 days
              </strong>
              <p>
                to a shortlist for a lead data engineer role open for months.
              </p>
              <blockquote>
                “They found people we didn’t know existed.”
                <cite>
                  Head of Data
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1573496267526-08a69e46a409?auto=format&fit=crop&w=900&q=80"} alt="Team planning session" loading="lazy" decoding="async" />
            <div>
              <small>
                Retail tech · Mobile
              </small>
              <strong>
                2 hires
              </strong>
              <p>
                still on the team after two years.
              </p>
              <blockquote>
                “The motivation checks really paid off.”
                <cite>
                  Engineering Director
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
