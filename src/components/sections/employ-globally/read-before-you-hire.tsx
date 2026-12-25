/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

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
          <a className="hod-link" href={href("/insights/")}>
            All insights
          </a>
        </div>
        {" "}
        <div className="hod-res-grid">
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Guide · 9 min
            </small>
            <b>
              EOR vs local entity: when to open a company abroad
            </b>
          </a>
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1533740566848-5f7d3e04e3d7?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Checklist
            </small>
            <b>
              Converting contractors to employees without misclassification risk
            </b>
          </a>
          {" "}
          <a className="hod-res" href={href("/insights/")}>
            <img src={"https://images.unsplash.com/photo-1611095790444-1dfa35e37b52?auto=format&fit=crop&w=700&q=80"} alt="" loading="lazy" decoding="async" />
            <small>
              Report · 2026
            </small>
            <b>
              Employer costs by country: what to budget on top of salary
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
