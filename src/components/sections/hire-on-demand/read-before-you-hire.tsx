/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function ReadBeforeYouHireSection() {
  return (
    <section className="content-section hod-resources">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <h2>
            {"Read "}
            <span className="muted-word">
              before you hire.
            </span>
          </h2>
          <a className="hod-link" href="#">
            All insights
          </a>
        </div>
        {" "}
        <div className="hod-res-grid">
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Guide · 8 min
            </small>
            <b>
              Contractor vs employee: the true cost of a developer
            </b>
          </a>
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1533740566848-5f7d3e04e3d7?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Hiring guide · 10 min
            </small>
            <b>
              How to onboard a remote contract engineer in week one
            </b>
          </a>
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1611095790444-1dfa35e37b52?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Report · 2026
            </small>
            <b>
              Global developer rates by country and seniority
            </b>
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
