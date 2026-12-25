/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function MatchingSection() {
  return (
    <section className="rbh-sec rbh-sec--soft" id="matching">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              HOW WE MATCH
            </span>
            <h2 className="rbh-h2">
              {"Pre-vetted, so it's fast."}
              <br />
              <span>
                {"Human-checked, so it's right."}
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            {"Everyone in our network is vetted before you ask, so we don't start from zero. Lens AI searches it in minutes, then recruiters check each match against your brief. That's how you get a shortlist in 24 hours without cutting corners."}
          </p>
          {" "}
        </div>
        {" "}
        <div className="pc-match">
          {" "}
          <div className="pc-funnel rbh-rv">
            {" "}
            <div style={{ "--w": "100%" } as CSSProperties}>
              <span>
                {"Pre-vetted network "}
                <i>
                  Vetted in advance
                </i>
              </span>
              <b>
                500,000+
              </b>
            </div>
            {" "}
            <div style={{ "--w": "84%" } as CSSProperties}>
              <span>
                {"Skill matches "}
                <i>
                  Lens AI · minutes
                </i>
              </span>
              <b>
                <mark className="ph" title="Sample data, confirm before launch">
                  2,400
                </mark>
              </b>
            </div>
            {" "}
            <div style={{ "--w": "68%" } as CSSProperties}>
              <span>
                {"Available now "}
                <i>
                  Lens AI · minutes
                </i>
              </span>
              <b>
                <mark className="ph" title="Sample data, confirm before launch">
                  180
                </mark>
              </b>
            </div>
            {" "}
            <div style={{ "--w": "52%" } as CSSProperties}>
              <span>
                {"Recruiter-reviewed "}
                <i>
                  People · hours
                </i>
              </span>
              <b>
                <mark className="ph" title="Sample data, confirm before launch">
                  24
                </mark>
              </b>
            </div>
            {" "}
            <div style={{ "--w": "36%" } as CSSProperties} className="end">
              <span>
                Your shortlist
              </span>
              <b>
                3–5
              </b>
            </div>
            {" "}
            <small className="pc-funnel-note">
              Example search: senior React.js developer, CET hours
            </small>
            {" "}
          </div>
          {" "}
          <div className="pc-team rbh-rv">
            {" "}
            <span className="pc-team-k">
              YOUR MATCHING TEAM
            </span>
            {" "}
            <div className="pc-person">
              <img src={"https://images.unsplash.com/photo-1701096374092-bb70915fdc5c?auto=format&fit=crop&crop=faces&w=400&h=600&q=80"} alt="" fetchPriority="high" decoding="async" />
              <div>
                <b>
                  <mark className="ph" title="Sample data, confirm before launch">
                    Name Surname
                  </mark>
                </b>
                <small>
                  Talent Partner, Europe
                </small>
              </div>
            </div>
            {" "}
            <div className="pc-person">
              <img src={"https://images.unsplash.com/photo-1649433658557-54cf58577c68?auto=format&fit=crop&crop=faces&w=400&h=600&q=80"} alt="" loading="lazy" decoding="async" />
              <div>
                <b>
                  <mark className="ph" title="Sample data, confirm before launch">
                    Name Surname
                  </mark>
                </b>
                <small>
                  Technical Recruiter, Engineering
                </small>
              </div>
            </div>
            {" "}
            <div className="pc-person">
              <img src={"https://images.unsplash.com/photo-1726156619056-5de67024df67?auto=format&fit=crop&crop=faces&w=400&h=600&q=80"} alt="" loading="lazy" decoding="async" />
              <div>
                <b>
                  <mark className="ph" title="Sample data, confirm before launch">
                    Name Surname
                  </mark>
                </b>
                <small>
                  Talent Partner, AI experts
                </small>
              </div>
            </div>
            {" "}
            <a className="pc-lens-link" href={href("/lens-ai/")}>
              <span>
                ✦
              </span>
              <div>
                <b>
                  Explore Lens AI
                </b>
                <small>
                  How our AI sources and screens talent
                </small>
              </div>
            </a>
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
