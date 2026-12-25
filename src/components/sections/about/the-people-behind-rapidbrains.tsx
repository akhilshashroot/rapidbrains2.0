/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function ThePeopleBehindRapidbrainsSection() {
  return (
    <section className="content-section ab-team">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              LEADERSHIP
            </span>
            <h2>
              {"The people "}
              <span className="muted-word">
                behind RapidBrains.
              </span>
            </h2>
          </div>
          <p>
            Leadership names, titles and photos are placeholders; replace with approved details.
          </p>
        </div>
        {" "}
        <div className="ab-team-grid">
          {" "}
          <article>
            <div className="ab-ph">
              <img src={"https://images.unsplash.com/photo-1600878459138-e1123b37cb30?auto=format&fit=crop&crop=faces&w=600&h=700&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            </div>
            <b>
              Anees T.
            </b>
            <small>
              {"Founder & CEO"}
            </small>
          </article>
          {" "}
          <article>
            <div className="ab-ph">
              <img src={"https://images.unsplash.com/photo-1726156619056-5de67024df67?auto=format&fit=crop&crop=faces&w=600&h=700&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            </div>
            <b>
              <mark className="ph" title="Confirm before launch">
                Name
              </mark>
            </b>
            <small>
              <mark className="ph" title="Confirm before launch">
                Head of Talent
              </mark>
            </small>
          </article>
          {" "}
          <article>
            <div className="ab-ph">
              <img src={"https://images.unsplash.com/photo-1752853872902-cecf7cc3a4e4?auto=format&fit=crop&crop=faces&w=600&h=700&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            </div>
            <b>
              <mark className="ph" title="Confirm before launch">
                Name
              </mark>
            </b>
            <small>
              <mark className="ph" title="Confirm before launch">
                Head of Global Employment
              </mark>
            </small>
          </article>
          {" "}
          <article>
            <div className="ab-ph">
              <img src={"https://images.unsplash.com/photo-1739785248579-cd43cdaac06b?auto=format&fit=crop&crop=faces&w=600&h=700&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            </div>
            <b>
              <mark className="ph" title="Confirm before launch">
                Name
              </mark>
            </b>
            <small>
              <mark className="ph" title="Confirm before launch">
                Head of Client Success
              </mark>
            </small>
          </article>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
