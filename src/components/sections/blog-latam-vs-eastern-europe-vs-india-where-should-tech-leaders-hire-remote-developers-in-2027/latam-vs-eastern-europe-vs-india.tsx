/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function LatamVsEasternEuropeVsIndiaSection() {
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
            LATAM vs. Eastern Europe vs. India
          </b>
        </nav>
        {" "}
        <a className="bp-cat" href={href("/insights/#blogs")}>
          Hiring costs
        </a>
        {" "}
        <h1>
          {"LATAM vs. Eastern Europe vs. India: "}
          <span>
            Where Should Tech Leaders Hire Remote Developers in 2027?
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
              <time dateTime="2026-12-01">
                01 Dec 2026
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
          <img src="https://api.grow.haassh.com/storage/blog/2dec_RB_Blog_e85e7078.webp" alt="LATAM vs. Eastern Europe vs. India: Where Should Tech Leaders Hire Remote Developers in 2027?" width="1200" height="630" fetchPriority="high" decoding="async" />
        </figure>
        {" "}
      </div>
      {" "}
    </section>
  );
}
