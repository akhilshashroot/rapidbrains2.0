/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function HireByExpertiseForTheWorkSection() {
  return (
    <section className="rb-hg rb-hg-none hod-hero dc-hero">
      {" "}
      <div className="wrap">
        {" "}
        <nav className="hod-crumbs" aria-label="Breadcrumb">
          <a href={href("/")}>
            Home
          </a>
          <span>
            /
          </span>
          <a href={href("/discover/technology/")}>
            Discover
          </a>
          <span>
            /
          </span>
          <b>
            Browse by Expertise
          </b>
        </nav>
        {" "}
        <div className="dc-hero-grid">
          {" "}
          <div>
            {" "}
            <h1>
              {"Hire by expertise, "}
              <span>
                for the work in front of you.
              </span>
            </h1>
            {" "}
            <p className="hod-lede">
              Hire technology specialists by the job to be done: a cloud migration, a security review, an ERP rollout. We match specialists who have delivered the same kind of project before, with references to prove it.
            </p>
            {" "}
          </div>
          {" "}
          <div className="dc-hero-vis">
            {" "}
            <div className="dc-hero-photo">
              <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=1200&q=85"} alt="Engineers working together at laptops" fetchPriority="high" decoding="async" />
            </div>
            {" "}
            <div className="dc-hero-tag">
              <i />
              <div>
                <b>
                  Practitioner-vetted
                </b>
                <small>
                  Assessed by senior engineers
                </small>
              </div>
            </div>
            {" "}
            <div className="dc-search-box">
              {" "}
              <label htmlFor="dcSearch">
                LENS AI
              </label>
              {" "}
              <div className="dc-search">
                <span aria-hidden="true">
                  ⌕
                </span>
                <input id="dcSearch" type="search" placeholder="Cloud migration, DevSecOps, ERP…" autoComplete="off" />
              </div>
              {" "}
              <div className="dc-search-hints">
                <span>
                  Popular:
                </span>
                <button data-q="cloud migration">
                  Cloud migration
                </button>
                <button data-q="security">
                  Security
                </button>
                <button data-q="payments">
                  Payments
                </button>
                <button data-q="legacy">
                  Modernisation
                </button>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
