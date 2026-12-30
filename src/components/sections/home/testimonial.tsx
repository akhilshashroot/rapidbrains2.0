/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset, href } from "@/lib/paths";

export default function TestimonialSection() {
  return (
    <section className="testimonial">
      {" "}
      <img src={asset("/assets/60ab055c.webp")} alt="River and cathedral towers under a vivid sunset sky" loading="lazy" decoding="async" />
      {" "}
      <div className="quote">
        Hire Globally.
        <br />
        Expert Engineering Talent.
        <br />
        Matched in 24 hours.
      </div>
      {" "}
      <div className="quote-card">
        <div>
          <strong>
            Powered by Lens AI
          </strong>
          <small>
            Talent intelligence behind every match
          </small>
        </div>
        <a href={href("/lens-ai/")} className="mini-link">
          Explore Lens AI
        </a>
      </div>
      {" "}
    </section>
  );
}
