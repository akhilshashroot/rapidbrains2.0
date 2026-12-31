/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

/**
 * Client stories: the same on every page that shows them. The slides are in public/js/f2edea09.js.
 * The hire pages introduce them in one sentence of their own ("hire").
 */
export default function ClientStoriesSection({ variant = "default" }: { variant?: "default" | "hire" }) {
  return (
    <section className="tm-section" id="testimonials" aria-label="Client testimonials">
      {" "}
      <div className="tm-container">
        {" "}
        <div className="tm-head">
          {" "}
          <div>
            {" "}
            <span className="tm-eyebrow">
              Client stories
            </span>
            {" "}
            <h2 className="tm-h2">
              Hear From the Companies
              <br />
              <span>
                Who Hired With RapidBrains
              </span>
            </h2>
            {" "}
            {variant === "hire" ? (
              <p>
                RapidBrains is a trusted talent sourcing partner for more than 1.5K customers across 85+ countries. Take a look at what Founders, CTOs, and talent leaders have to say about working with RapidBrains.
              </p>
            ) : (
              <p>
                RapidBrains is a trusted tech talent partner for more than 1.5K customers across 85+ countries, giving them access to global tech talent.
                <br className="tm-br" />
                Take a look at what Founders, CTOs, and talent leaders have to say about working with RapidBrains.
              </p>
            )}
            {" "}
          </div>
          {" "}
          <div className="tm-nav">
            <button type="button" id="tmPrev" aria-label="Previous testimonial">
              ←
            </button>
            <button type="button" id="tmNext" aria-label="Next testimonial">
              →
            </button>
          </div>
          {" "}
        </div>
        {" "}
        <div className="tm-stage" aria-live="polite">
          {" "}
          <div className="tm-photo" id="tmPhoto">
            {" "}
            <span className="tm-photo-tag">
              <i />
              <span id="tmTag">
                Mortgage lending · US
              </span>
            </span>
            {" "}
            <img className="is-on" src={asset("/assets/2a054552.jpg")} alt="Tyler Plack, South River Mortgage" loading="lazy" decoding="async" />
            {" "}
            <img src={asset("/assets/1348e3a6.jpg")} alt="Pramod Muralidharan, adesso SE" loading="lazy" decoding="async" />
            {" "}
            <img src={asset("/assets/f65bb82b.jpg")} alt="" loading="lazy" decoding="async" />
            {" "}
            <img src={asset("/assets/cf30c24b.jpg")} alt="" loading="lazy" decoding="async" />
            {" "}
            <img src={asset("/assets/3be7a099.jpg")} alt="" loading="lazy" decoding="async" />
            {" "}
            <img src={asset("/assets/5507539c.jpg")} alt="" loading="lazy" decoding="async" />
            {" "}
            <div className="tm-metric tm-fade" id="tmMetric">
              <strong>
                Since 2023
              </strong>
              <span>
                Dedicated engineering team across Python, PHP and DevOps
              </span>
            </div>
            {" "}
          </div>
          {" "}
          <article className="tm-card">
            {" "}
            <div className="tm-card-top tm-fade" id="tmTop">
              <span className="tm-company">
                <i>
                  ◇
                </i>
                {" South River Mortgage"}
              </span>
              <span className="tm-service">
                Dedicated Teams
              </span>
            </div>
            {" "}
            <div>
              {" "}
              <div className="tm-mark" aria-hidden="true">
                “
              </div>
              {" "}
              <blockquote className="tm-quote tm-quote--long tm-fade" id="tmQuote">
                RapidBrains has been transformational for our business. We started with one staff member and a part-time team to cover our end-user support. Today we employ a small dedicated team of engineers who focus exclusively on our needs. As an engineer myself, I have been impressed with the teams’ working knowledge of various environments (both legacy and new), specifically Python, PHP, and DevOps (which had historically been challenges within our space). I’ve slowly been replacing our stateside team members with team members from RapidBrains, only to find that their code quality is better, work is completed faster, and at a lower cost. We started work together in 2023 and haven’t looked back — today I consider RapidBrains a strategic partner.
              </blockquote>
              <button type="button" className="tm-more" id="tmMore" aria-expanded="false" hidden>
                Read more
              </button>
              {" "}
            </div>
            {" "}
            <div className="tm-person tm-fade" id="tmPerson">
              <img src={asset("/assets/2a054552.jpg")} alt="" loading="lazy" decoding="async" />
              <div>
                <b>
                  Tyler Plack
                </b>
                <small>
                  {"President & CTO, South River Mortgage"}
                </small>
              </div>
            </div>
            {" "}
          </article>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
