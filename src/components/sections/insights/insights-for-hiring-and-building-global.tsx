/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";
import { getPublishedPosts } from "@/lib/blog/api";

export default async function InsightsForHiringAndBuildingGlobalSection() {
  // The trending blog is the newest post written in Grow; with none published the slot is left out.
  const [latest] = await getPublishedPosts();
  const num = (i: number) => String(i + (latest ? 1 : 0)).padStart(2, "0");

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
              {latest && (
                <li>
                  <a href={href(`/blog/${latest.slug}/`)}>
                    <span className="tr-n">
                      01
                    </span>
                    {latest.hero_image_url && (
                      <span className="tr-img">
                        <img src={latest.hero_image_url} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
                      </span>
                    )}
                    <span className="tr-t">
                      <em>
                        Blog
                      </em>
                      <b>
                        {latest.title}
                      </b>
                      <small>
                        {latest.reading_minutes} min read
                      </small>
                    </span>
                  </a>
                </li>
              )}
              <li>
                <a href="#whitepapers" data-tab-link="whitepapers">
                  <span className="tr-n">
                    {num(1)}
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
                    {num(2)}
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
                    {num(3)}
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
