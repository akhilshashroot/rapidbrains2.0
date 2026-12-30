/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function GreatTeamsWithoutBordersSection() {
  return (
    <section className="rb-hg rb-hg-none ab-hero">
      {" "}
      <div className="wrap ab-hero-grid">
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
              Company
            </a>
            <span>
              /
            </span>
            <b>
              About Us
            </b>
          </nav>
          {" "}
          <h1>
            {"Great teams, "}
            <span>
              without borders.
            </span>
          </h1>
          {" "}
          <p className="ab-lede">
            RapidBrains is a global talent partner with built-in Employer of Record. We help companies find vetted technology talent anywhere, hire them in days, and employ them compliantly, so building a team never stops at a border.
          </p>
          {" "}
          <div className="ab-ctas">
            <a className="btn" href="#callback">
              Let’s Connect
            </a>
            <a className="hod-link" href={href("/jobs/")}>
              Join as talent
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <div className="ab-mosaic" aria-hidden="true">
          {" "}
          <div className="ab-m ab-m--1">
            <img src={"https://images.unsplash.com/photo-1758691737060-3814f16d5aba?auto=format&fit=crop&w=900&q=85"} alt="" data-rb-onerror="this.remove()" fetchPriority="high" decoding="async" />
          </div>
          {" "}
          <div className="ab-m ab-m--2">
            <img src={"https://images.unsplash.com/photo-1630673287511-4d477913d7a0?auto=format&fit=crop&w=700&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
          </div>
          {" "}
          <div className="ab-m ab-m--3">
            <img src={"https://images.unsplash.com/photo-1681949215173-fe0d15c790c1?auto=format&fit=crop&w=700&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
          </div>
          {" "}
          <div className="ab-tag">
            <b>
              Since 2008
            </b>
            <span>
              backed by HashRoot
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
