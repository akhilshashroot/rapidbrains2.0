/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function YouMightAlsoLikeSection() {
  return (
    <section className="content-section bp-related">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"You might "}
              <span className="muted-word">
                also like.
              </span>
            </h2>
          </div>
          <a className="hod-link" href={href("/insights/#blogs")}>
            All blogs
          </a>
        </div>
        {" "}
        <div className="bp-rel-grid">
          {" "}
          <a className="bp-rel" href={href("/blog/offshore-team-management-best-practices-how-engineering-leaders-scale-without-friction/")}>
            <div className="bp-rel-img">
              <img src="https://api.grow.haassh.com/storage/blog/09_Dec_RB_Blog_2ffefef6.webp" alt="Offshore Team Management Best Practices: How Engineering Leaders Scale Without Friction" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
            </div>
            <div>
              <small>
                Remote teams · 7 min read
              </small>
              <b>
                Offshore Team Management Best Practices: How Engineering Leaders Scale Without Friction
              </b>
              <span>
                07 Dec 2026
              </span>
            </div>
          </a>
          {" "}
          <a className="bp-rel" href={href("/blog/latam-vs-eastern-europe-vs-india-where-should-tech-leaders-hire-remote-developers-in-2027/")}>
            <div className="bp-rel-img">
              <img src="https://api.grow.haassh.com/storage/blog/2dec_RB_Blog_e85e7078.webp" alt="LATAM vs. Eastern Europe vs. India: Where Should Tech Leaders Hire Remote Developers in 2027?" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
            </div>
            <div>
              <small>
                Hiring costs · 7 min read
              </small>
              <b>
                LATAM vs. Eastern Europe vs. India: Where Should Tech Leaders Hire Remote Developers in 2027?
              </b>
              <span>
                01 Dec 2026
              </span>
            </div>
          </a>
          {" "}
          <a className="bp-rel" href={href("/blog/it-staff-augmentation-vs-managed-contract-staffing-clarifying-control-management-overhead-and-ip-ownership/")}>
            <div className="bp-rel-img">
              <img src="https://api.grow.haassh.com/storage/blog/24_Nov_RB_BLog_fd169414.webp" alt="IT Staff Augmentation vs. Managed Contract Staffing: Control, Overhead and IP" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
            </div>
            <div>
              <small>
                Engagement models · 8 min read
              </small>
              <b>
                IT Staff Augmentation vs. Managed Contract Staffing: Control, Overhead and IP
              </b>
              <span>
                24 Nov 2026
              </span>
            </div>
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
