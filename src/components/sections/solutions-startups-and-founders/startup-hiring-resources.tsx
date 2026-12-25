/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function StartupHiringResourcesSection() {
  return (
    <section className="content-section hod-resources">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Startup hiring "}
              <span className="muted-word">
                resources.
              </span>
            </h2>
          </div>
          <p>
            Guides for founders hiring their first engineers.
          </p>
        </div>
        {" "}
        <div className="hod-res-grid">
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Guide · 10 min
            </small>
            <b>
              How much does it cost to build an MVP in 2026?
            </b>
          </a>
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1630673287511-4d477913d7a0?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Checklist
            </small>
            <b>
              Your first engineering hire: a founder’s checklist
            </b>
          </a>
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1646066490199-a395f7194f9e?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Report · 2026
            </small>
            <b>
              Startup hiring benchmarks: team shape and cost by stage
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
