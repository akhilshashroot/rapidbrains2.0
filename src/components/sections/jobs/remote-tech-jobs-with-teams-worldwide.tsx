/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function RemoteTechJobsWithTeamsWorldwideSection() {
  return (
    <section className="rb-hg rb-hg-none jb-hero">
      {" "}
      <div className="wrap jb-hero-grid">
        {" "}
        <div className="jb-hero-copy">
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
              Open Jobs
            </b>
          </nav>
          {" "}
          <h1>
            {"Remote tech jobs "}
            <span>
              with teams worldwide.
            </span>
          </h1>
          {" "}
          <p className="jb-lede">
            Remote developer jobs, contract and full-time, with companies in Germany, Europe, the US and beyond. Get vetted once, then apply with one profile.
          </p>
          {" "}
          <form className="jb-search" id="jbSearch" role="search">
            {" "}
            <span className="jb-search-ic" aria-hidden="true">
              ⌕
            </span>
            {" "}
            <input id="jbQ" type="search" placeholder="Role, skill or technology, e.g. React.js" aria-label="Search jobs" />
            {" "}
            <select id="jbType" aria-label="Engagement type">
              <option value="">{"Any engagement"}</option>
              <option>{"Contract"}</option>
              <option>{"Full-time"}</option>
              <option>{"Part-time"}</option>
            </select>
            {" "}
            <button className="btn" type="submit">
              Search jobs
            </button>
            {" "}
          </form>
          {" "}
          <div className="jb-pop">
            <span>
              Popular:
            </span>
            <button type="button" data-q="React.js">
              React.js
            </button>
            <button type="button" data-q="Python">
              Python
            </button>
            <button type="button" data-q="DevOps">
              DevOps
            </button>
            <button type="button" data-q="AI">
              AI / LLM
            </button>
            <button type="button" data-q="Data">
              Data
            </button>
          </div>
          {" "}
        </div>
        {" "}
        <div className="jb-hero-visual" aria-hidden="true">
          {" "}
          <div className="jb-halo" />
          {" "}
          <div className="jb-hero-photo">
            <img src={"https://images.unsplash.com/photo-1758691737060-3814f16d5aba?auto=format&fit=crop&w=1100&q=85"} alt="" fetchPriority="high" decoding="async" />
          </div>
          {" "}
          <div className="jb-stats">
            <div>
              <b id="jbCount">
                0
              </b>
              <span>
                open roles
              </span>
            </div>
            <div>
              <b>
                18
              </b>
              <span>
                countries hiring
              </span>
            </div>
            <div>
              <b>
                7 days
              </b>
              <span>
                to first interview
              </span>
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
