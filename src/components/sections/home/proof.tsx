/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import type { CSSProperties } from "react";
import { asset } from "@/lib/paths";

export default function ProofSection() {
  return (
    <section className="proof-section" id="proof">
      {" "}
      <div className="wrap">
        {" "}
        <div className="proof-heading">
          {" "}
          <h2>
            {"Don't Just Take Our Word for It"}
          </h2>
          {" "}
          <p>
            9,677+ Active Hiring Teams
          </p>
          {" "}
        </div>
        {" "}
        <div className="proof-total" data-comment-anchor="cfb734fc08-div">
          {" "}
          <strong>
            26,900,789
          </strong>
          {" "}
          <span>
            Talent interactions powered by RapidBrains
          </span>
          {" "}
        </div>
        {" "}
        <div className="proof-stage">
          {" "}
          <div className="rb-stat rb-stat--proof" style={{ "--tint": "rgba(211,174,255,.36)" } as CSSProperties}>
            <div className="rb-stat-top">
              <span>
                UP TO
              </span>
              <span className="rb-stat-index">
                02
              </span>
            </div>
            <div className="rb-stat-number">
              95
              <small>
                %
              </small>
            </div>
            <div className="rb-stat-label">
              Retention Rate
            </div>
            <div className="rb-stat-desc">
              Build stable, long-term talent relationships
            </div>
          </div>
          {" "}
          <div className="proof-banner">
            {" "}
            <img src={asset("/assets/73f90c6f.jpg")} alt="Golden sunset over rolling hills and wildflower fields" loading="lazy" decoding="async" />
            {" "}
            <div className="proof-banner-content" data-comment-anchor="cba8b50aa2-div">
              {" "}
              <h3>
                Find Tech Talent That Fits Your Project
              </h3>
              {" "}
              <p style={{ maxWidth: "min(92%,780px)", lineHeight: "1.55" }}>
                RapidBrains instantly matches your requirements with pre-screened remote tech talent, from engineers and designers to data and AI specialists, with the expertise to take on your project.
              </p>
              {" "}
              <a className="btn" href="#contact">
                Find Talent
              </a>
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
