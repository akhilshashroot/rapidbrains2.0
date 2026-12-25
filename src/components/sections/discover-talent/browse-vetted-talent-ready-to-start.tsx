/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function BrowseVettedTalentReadyToStartSection() {
  return (
    <section className="hod-hero dc-hero">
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
            Browse by Talent
          </b>
        </nav>
        {" "}
        <div className="dc-hero-grid">
          {" "}
          <div>
            {" "}
            <h1>
              {"Browse vetted talent, "}
              <span>
                ready to start.
              </span>
            </h1>
            {" "}
            <p className="hod-lede">
              See real profiles with skills, seniority, location and rates. Every person has passed 5-stage vetting and can join your team on contract, as part of a dedicated team or as a permanent hire.
            </p>
            {" "}
          </div>
          {" "}
          <div className="dc-hero-vis">
            {" "}
            <div className="dc-hero-photo">
              <img src={"https://images.unsplash.com/photo-1758691737060-3814f16d5aba?auto=format&fit=crop&w=1200&q=85"} alt="Team of developers collaborating" fetchPriority="high" decoding="async" />
            </div>
            {" "}
            <div className="dc-hero-tag">
              <i />
              <div>
                <b>
                  Talent available now
                </b>
                <small>
                  500k+ vetted profiles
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
                <input id="dcSearch" type="search" placeholder="Name, skill or role…" autoComplete="off" />
              </div>
              {" "}
              <div className="dc-search-hints">
                <span>
                  Popular:
                </span>
                <button data-q="backend">
                  Backend
                </button>
                <button data-q="react">
                  React
                </button>
                <button data-q="data">
                  Data
                </button>
                <button data-q="devops">
                  DevOps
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
