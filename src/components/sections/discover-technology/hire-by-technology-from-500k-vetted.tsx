/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function HireByTechnologyFrom500kVettedSection() {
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
            Browse by Technology
          </b>
        </nav>
        {" "}
        <div className="dc-hero-grid">
          {" "}
          <div>
            {" "}
            <h1>
              {"Hire by technology, "}
              <span>
                from 500k+ vetted talents.
              </span>
            </h1>
            {" "}
            <p className="hod-lede">
              Hire remote developers by technology. Pick a language, framework or platform to see available talent, typical rates and how fast you can start. Every profile has passed 5-stage vetting, and talent can be onboarded in 24 hours.
            </p>
            {" "}
          </div>
          {" "}
          <div className="dc-hero-vis">
            {" "}
            <div className="dc-hero-photo">
              <img src={"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"} alt="Developer writing code on a laptop" fetchPriority="high" decoding="async" />
            </div>
            {" "}
            <div className="dc-hero-tag">
              <i />
              <div>
                <b>
                  Talent available now
                </b>
                <small>
                  Across 40+ technologies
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
                <input id="dcSearch" type="search" placeholder="React, Python, Kubernetes…" autoComplete="off" />
              </div>
              {" "}
              <div className="dc-search-hints">
                <span>
                  Popular:
                </span>
                <button data-q="react">
                  React
                </button>
                <button data-q="python">
                  Python
                </button>
                <button data-q="aws">
                  AWS
                </button>
                <button data-q="llm">
                  LLMs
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
