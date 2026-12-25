/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function LogisticsHiringResourcesSection() {
  return (
    <section className="content-section hod-resources">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Logistics hiring "}
              <span className="muted-word">
                resources.
              </span>
            </h2>
          </div>
          <p>
            Guides for leaders building supply chain software.
          </p>
        </div>
        {" "}
        <div className="hod-res-grid">
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1630673265211-8f8aca42fd5e?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Guide · 9 min
            </small>
            <b>
              Hiring optimisation engineers for routing and scheduling
            </b>
          </a>
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1482745637430-91c0bbcea3e1?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Checklist
            </small>
            <b>
              EDI and carrier integrations: what to test before go-live
            </b>
          </a>
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1646066490199-a395f7194f9e?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Report · 2026
            </small>
            <b>
              Logistics software engineering rates by role and region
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
