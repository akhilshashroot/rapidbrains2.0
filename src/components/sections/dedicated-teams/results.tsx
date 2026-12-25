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
              {"Teams that shipped faster "}
              <span className="muted-word">
                with a dedicated team.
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
            <img src={"https://images.unsplash.com/photo-1616587226157-48e49175ee20?auto=format&fit=crop&w=900&q=80"} alt="Distributed product team" loading="lazy" decoding="async" />
            <div>
              <small>
                SaaS · New product
              </small>
              <strong>
                14 weeks
              </strong>
              <p>
                from kick-off to MVP launch with a six-person squad.
              </p>
              <blockquote>
                “It felt like our own team from week one.”
                <cite>
                  CPO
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
                2 squads
              </strong>
              <p>
                added in one quarter without opening an office.
              </p>
              <blockquote>
                “We scaled delivery, not overhead.”
                <cite>
                  CTO
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1573496267526-08a69e46a409?auto=format&fit=crop&w=900&q=80"} alt="Developers working together" loading="lazy" decoding="async" />
            <div>
              <small>
                Healthtech · Modernise
              </small>
              <strong>
                60% faster
              </strong>
              <p>
                releases after a dedicated team took over the legacy platform.
              </p>
              <blockquote>
                “They cleared years of tech debt while we kept shipping.”
                <cite>
                  VP Engineering
                </cite>
              </blockquote>
            </div>
          </article>
          {" "}
          <article className="hod-case">
            <img src={"https://images.unsplash.com/photo-1611095790444-1dfa35e37b52?auto=format&fit=crop&w=900&q=80"} alt="Team planning session" loading="lazy" decoding="async" />
            <div>
              <small>
                E-commerce · Mobile
              </small>
              <strong>
                4.8★
              </strong>
              <p>
                app rating after a dedicated mobile team rebuilt the apps.
              </p>
              <blockquote>
                “Stable people, steady improvements.”
                <cite>
                  Head of Digital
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
