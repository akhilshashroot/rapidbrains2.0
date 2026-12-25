/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function MakeGreatTeamsAffordableForEverySection() {
  return (
    <section className="content-section ab-mv">
      {" "}
      <div className="wrap ab-mv-grid">
        {" "}
        <article className="ab-mv-card">
          <small>
            Our mission
          </small>
          <h3>
            Make great teams affordable for every company.
          </h3>
          <p>
            We help businesses lower hiring and employment costs by building teams with skilled remote talent from anywhere in the world.
          </p>
        </article>
        {" "}
        <article className="ab-mv-card ab-mv-card--img">
          <img src={"https://images.unsplash.com/photo-1630673265211-8f8aca42fd5e?auto=format&fit=crop&w=1000&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
          <div>
            <small>
              Our vision
            </small>
            <h3>
              Opportunity for everyone.
            </h3>
            <p>
              Connect the right talent with the right organisations, wherever they are.
            </p>
          </div>
        </article>
        {" "}
      </div>
      {" "}
    </section>
  );
}
