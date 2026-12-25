/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function HealthtechHiringResourcesSection() {
  return (
    <section className="content-section hod-resources">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Healthtech hiring "}
              <span className="muted-word">
                resources.
              </span>
            </h2>
          </div>
          <p>
            Guides for engineering leaders in healthcare and life sciences.
          </p>
        </div>
        {" "}
        <div className="hod-res-grid">
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1630673265211-8f8aca42fd5e?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Guide · 10 min
            </small>
            <b>
              HL7 vs FHIR: what to look for when hiring interoperability engineers
            </b>
          </a>
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1482745637430-91c0bbcea3e1?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Checklist
            </small>
            <b>
              Giving external engineers safe access to PHI
            </b>
          </a>
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1646066490199-a395f7194f9e?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Report · 2026
            </small>
            <b>
              Healthtech engineering rates by role and region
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
