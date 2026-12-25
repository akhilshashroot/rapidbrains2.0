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
              {"Teams that moved faster "}
              <span className="muted-word">
                with on-demand talent.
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
                Fintech scale-up · Backend
              </small>
              <strong>
                4 engineers
              </strong>
              <p>
                onboarded in 9 days to clear a payments backlog before launch.
              </p>
              <blockquote>
                “We had senior people in our standups within two weeks.”
                <cite>
                  VP Engineering
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1523789265170-a9376a327aed?auto=format&fit=crop&w=900&q=80"} alt="Modern office workspace" loading="lazy" decoding="async" />
            <div>
              <small>
                SaaS platform · DevOps
              </small>
              <strong>
                38% lower
              </strong>
              <p>
                monthly engineering cost after moving cloud work to contract engineers.
              </p>
              <blockquote>
                “Payroll and compliance simply stopped being our problem.”
                <cite>
                  CTO
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1616587226157-48e49175ee20?auto=format&fit=crop&w=900&q=80"} alt="Developers working together" loading="lazy" decoding="async" />
            <div>
              <small>
                Healthtech · AI
              </small>
              <strong>
                1st LLM feature
              </strong>
              <p>
                shipped in 6 weeks with one contract AI engineer, later hired permanently.
              </p>
              <blockquote>
                “Trying before hiring removed all the risk.”
                <cite>
                  Head of Product
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1573496267526-08a69e46a409?auto=format&fit=crop&w=900&q=80"} alt="Team planning session" loading="lazy" decoding="async" />
            <div>
              <small>
                E-commerce · Mobile
              </small>
              <strong>
                2 apps
              </strong>
              <p>
                rebuilt in React Native by a three-person contract squad over one quarter.
              </p>
              <blockquote>
                “We scaled up for the build and back down after.”
                <cite>
                  Engineering Manager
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
