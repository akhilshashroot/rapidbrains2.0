/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function SaasHiringResourcesSection() {
  return (
    <section className="content-section hod-resources">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"SaaS hiring "}
              <span className="muted-word">
                resources.
              </span>
            </h2>
          </div>
          <p>
            Guides for engineering leaders adding capacity.
          </p>
        </div>
        {" "}
        <div className="hod-res-grid">
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1630673265211-8f8aca42fd5e?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Guide · 12 min
            </small>
            <b>
              How to staff an AI feature team for your SaaS product
            </b>
          </a>
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1482745637430-91c0bbcea3e1?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Checklist
            </small>
            <b>
              Onboarding external engineers without failing your SOC 2 audit
            </b>
          </a>
          {" "}
          <a className="hod-res" href="#">
            <img src={"https://images.unsplash.com/photo-1646066490199-a395f7194f9e?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Report · 2026
            </small>
            <b>
              SaaS engineering salaries and rates by role and region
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
