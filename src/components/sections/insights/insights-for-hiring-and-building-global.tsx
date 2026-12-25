/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function InsightsForHiringAndBuildingGlobalSection() {
  return (
    <section className="rb-hg rb-hg-none hod-hero in-hero">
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
          <b>
            Insights
          </b>
        </nav>
        {" "}
        <div className="in-hero-grid">
          {" "}
          <div>
            {" "}
            <h1>
              {"Insights for hiring "}
              <span>
                and building global teams.
              </span>
            </h1>
            {" "}
            <p className="hod-lede">
              Case studies, research, guides and answers, all in one place.
            </p>
            {" "}
            <form className="in-search" id="inSearchForm" role="search">
              <span aria-hidden="true">
                ⌕
              </span>
              <input id="inSearch" type="search" placeholder="Search blogs, guides, case studies…" aria-label="Search insights" />
              <button className="btn" type="submit">
                Search
              </button>
            </form>
            {" "}
          </div>
          {" "}
          <aside className="in-trend" aria-label="What's trending">
            {" "}
            <div className="tr-h">
              <span className="tr-fire" aria-hidden="true" />
              <b>
                What’s trending
              </b>
              <small>
                This week
              </small>
            </div>
            {" "}
            <ol>
              <li>
                <a href="#blogs" data-tab-link="blogs">
                  <span className="tr-n">
                    01
                  </span>
                  <span className="tr-img">
                    <img src={"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=300&h=300&q=70"} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
                  </span>
                  <span className="tr-t">
                    <em>
                      Blog
                    </em>
                    <b>
                      How much does it cost to hire a remote developer in 2026?
                    </b>
                    <small>
                      8 min read
                    </small>
                  </span>
                </a>
              </li>
              <li>
                <a href="#whitepapers" data-tab-link="whitepapers">
                  <span className="tr-n">
                    02
                  </span>
                  <span className="tr-img">
                    <img src={"https://images.unsplash.com/photo-1573496267526-08a69e46a409?auto=format&fit=crop&w=300&h=300&q=70"} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
                  </span>
                  <span className="tr-t">
                    <em>
                      Report
                    </em>
                    <b>
                      The 2026 Global Tech Talent Report
                    </b>
                    <small>
                      34 pages
                    </small>
                  </span>
                </a>
              </li>
              <li>
                <a href="#podcast" data-tab-link="podcast">
                  <span className="tr-n">
                    03
                  </span>
                  <span className="tr-img">
                    <img src={"https://images.unsplash.com/photo-1758691737060-3814f16d5aba?auto=format&fit=crop&w=300&h=300&q=70"} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
                  </span>
                  <span className="tr-t">
                    <em>
                      Podcast
                    </em>
                    <b>
                      Ep. 24: Hiring your first 10 engineers
                    </b>
                    <small>
                      18 min
                    </small>
                  </span>
                </a>
              </li>
              <li>
                <a href="#case-studies" data-tab-link="case-studies">
                  <span className="tr-n">
                    04
                  </span>
                  <span className="tr-img">
                    <img src={"https://images.unsplash.com/photo-1758691736804-4e88c52ad58b?auto=format&fit=crop&w=300&h=300&q=70"} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
                  </span>
                  <span className="tr-t">
                    <em>
                      Case study
                    </em>
                    <b>
                      AI copilot from prototype to production
                    </b>
                    <small>
                      5 min read
                    </small>
                  </span>
                </a>
              </li>
            </ol>
            {" "}
          </aside>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
