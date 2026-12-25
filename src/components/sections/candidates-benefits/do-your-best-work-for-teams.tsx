/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function DoYourBestWorkForTeamsSection() {
  return (
    <section className="rb-hg rb-hg-none bn-hero">
      {" "}
      <div className="wrap bn-hero-grid">
        {" "}
        <div>
          {" "}
          <nav className="hod-crumbs" aria-label="Breadcrumb">
            <a href={href("/")}>
              Home
            </a>
            <span>
              /
            </span>
            <a href="#">
              Candidates
            </a>
            <span>
              /
            </span>
            <b>
              Benefits
            </b>
          </nav>
          {" "}
          <h1>
            {"Do your best work, "}
            <span>
              for teams worldwide.
            </span>
          </h1>
          {" "}
          <p className="bn-lede">
            Join RapidBrains to work remotely with vetted companies in Germany, Europe, the US and beyond. Get vetted once, get matched to roles that fit, and get paid on time, every month.
          </p>
          {" "}
          <div className="bn-ctas">
            <a className="btn" href={"#"}>
              Create your profile
            </a>
            <a className="hod-link" href={href("/jobs/")}>
              See open jobs
            </a>
          </div>
          {" "}
          <ul className="bn-ticks">
            <li>
              Free for candidates
            </li>
            <li>
              Remote, from 85+ countries
            </li>
            <li>
              Paid monthly, in local currency
            </li>
          </ul>
          {" "}
        </div>
        {" "}
        <div className="bn-hero-visual">
          {" "}
          <div className="bn-photo">
            <img src={"https://images.unsplash.com/photo-1630673287511-4d477913d7a0?auto=format&fit=crop&w=1200&q=85"} alt="Remote engineers collaborating on a video call" data-rb-onerror="this.remove()" fetchPriority="high" decoding="async" />
          </div>
          {" "}
          <div className="bn-chip">
            <b>
              500k+
            </b>
            <span>
              professionals in our network
            </span>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
