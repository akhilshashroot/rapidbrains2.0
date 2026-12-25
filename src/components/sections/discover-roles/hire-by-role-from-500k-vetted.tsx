/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset, href } from "@/lib/paths";

export default function HireByRoleFrom500kVettedSection() {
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
            Browse by Role
          </b>
        </nav>
        {" "}
        <div className="dc-hero-grid">
          {" "}
          <div>
            {" "}
            <h1>
              {"Hire by role, "}
              <span>
                from 500k+ vetted talents.
              </span>
            </h1>
            {" "}
            <p className="hod-lede">
              Choose the role you need to fill, from backend engineers to solutions architects. Each profile is assessed against the responsibilities of that role, not only the tools on the CV.
            </p>
            {" "}
          </div>
          {" "}
          <div className="dc-hero-vis">
            {" "}
            <div className="dc-hero-photo">
              <img src={asset("/assets/e14f9de0.jpg")} alt="Team discussing roles around a meeting table" fetchPriority="high" decoding="async" />
            </div>
            {" "}
            <div className="dc-hero-tag">
              <i />
              <div>
                <b>
                  Talent available now
                </b>
                <small>
                  Matched to role responsibilities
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
                <input id="dcSearch" type="search" placeholder="Backend Engineer, Tech Lead, QA…" autoComplete="off" />
              </div>
              {" "}
              <div className="dc-search-hints">
                <span>
                  Popular:
                </span>
                <button data-q="backend">
                  Backend
                </button>
                <button data-q="devops">
                  DevOps
                </button>
                <button data-q="tech lead">
                  Tech Lead
                </button>
                <button data-q="data engineer">
                  Data Engineer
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
