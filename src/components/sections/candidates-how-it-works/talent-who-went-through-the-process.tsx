/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function TalentWhoWentThroughTheProcessSection() {
  return (
    <section className="content-section hw-real">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              REAL STORIES
            </span>
            <h2>
              {"Talent who went "}
              <span className="muted-word">
                through the process.
              </span>
            </h2>
          </div>
          <p>
            Illustrative stories for this design preview; replace with approved talent stories.
          </p>
        </div>
        {" "}
        <div className="hw-real-grid">
          <article className="hw-story-card">
            <img src={"https://images.unsplash.com/photo-1794077980412-71919aebfe15?auto=format&fit=crop&crop=faces&w=700&h=700&q=75"} alt="Rafael M." data-rb-onerror="this.remove()" decoding="async" />
            <div>
              <blockquote>
                “Vetting was tough but fair. Three weeks later I was working with a team in Munich.”
              </blockquote>
              <b>
                Rafael M.
              </b>
              <small>
                Senior React.js Developer · São Paulo, Brazil
              </small>
              <div className="hw-sc-tags">
                <span>
                  7 yrs
                </span>
                <span>
                  React · TypeScript
                </span>
              </div>
            </div>
          </article>
          <article className="hw-story-card">
            <img src={"https://images.unsplash.com/photo-1589729132389-8f0e0b55b91e?auto=format&fit=crop&crop=faces&w=700&h=700&q=75"} alt="Anna W." data-rb-onerror="this.remove()" decoding="async" />
            <div>
              <blockquote>
                “My talent partner prepared me for every interview. I knew exactly what to expect.”
              </blockquote>
              <b>
                Anna W.
              </b>
              <small>
                Data Engineer · Kraków, Poland
              </small>
              <div className="hw-sc-tags">
                <span>
                  6 yrs
                </span>
                <span>
                  Spark · dbt · Snowflake
                </span>
              </div>
            </div>
          </article>
          <article className="hw-story-card">
            <img src={"https://images.unsplash.com/photo-1730458001174-37727302f4a1?auto=format&fit=crop&crop=faces&w=700&h=700&q=75"} alt="Vikram S." data-rb-onerror="this.remove()" decoding="async" />
            <div>
              <blockquote>
                “Paid on time every month, and the client extended my contract twice.”
              </blockquote>
              <b>
                Vikram S.
              </b>
              <small>
                Lead Backend Engineer · Bengaluru, India
              </small>
              <div className="hw-sc-tags">
                <span>
                  10 yrs
                </span>
                <span>
                  Java · Kafka · AWS
                </span>
              </div>
            </div>
          </article>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
