/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function OffshoreTeamManagementBestPracticesHowSection() {
  return (
    <section className="rb-hg rb-hg-none hod-hero bp-hero">
      {" "}
      <div className="wrap bp-head">
        {" "}
        <nav className="hod-crumbs" aria-label="Breadcrumb">
          <a href={href("/")}>
            Home
          </a>
          <span>
            /
          </span>
          <a href={href("/insights/")}>
            Insights
          </a>
          <span>
            /
          </span>
          <a href={href("/insights/#blogs")}>
            Blogs
          </a>
          <span>
            /
          </span>
          <b>
            Offshore team management best practices
          </b>
        </nav>
        {" "}
        <a className="bp-cat" href={href("/insights/#blogs")}>
          Remote teams
        </a>
        {" "}
        <h1>
          {"Offshore Team Management Best Practices: "}
          <span>
            How Engineering Leaders Scale Without Friction
          </span>
        </h1>
        {" "}
        <div className="bp-meta">
          {" "}
          <div className="bp-author">
            <span className="bp-av">
              TA
            </span>
            <div>
              <b>
                Treasa Antony Thoppil
              </b>
              <small>
                Content writer, RapidBrains [confirm role]
              </small>
            </div>
          </div>
          {" "}
          <ul>
            {" "}
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M4 10h16M9 3v4M15 3v4" />
              </svg>
              {"Published "}
              <time dateTime="2026-12-07">
                07 Dec 2026
              </time>
            </li>
            {" "}
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l3 2" />
              </svg>
              <span id="bpRead">
                7 min read
              </span>
            </li>
            {" "}
          </ul>
          {" "}
        </div>
        {" "}
        {" "}
        <figure className="bp-banner">
          <img src="https://api.grow.haassh.com/storage/blog/09_Dec_RB_Blog_2ffefef6.webp" alt="Offshore Team Management Best Practices: How Engineering Leaders Scale Without Friction" width="1200" height="630" fetchPriority="high" decoding="async" />
        </figure>
        {" "}
      </div>
      {" "}
    </section>
  );
}
