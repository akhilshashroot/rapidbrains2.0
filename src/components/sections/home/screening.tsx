/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset, href } from "@/lib/paths";

export default function ScreeningSection() {
  return (
    <section className="content-section screening-section" id="screening">
      {" "}
      <div className="wrap">
        {" "}
        <div className="screening-intro">
          {" "}
          <div className="screening-heading">
            <span className="eyebrow-small">
              THE RAPIDBRAINS QUALITY FRAMEWORK
            </span>
            <h2>
              Vetted. Tested.
              <br />
              <span className="muted-word">
                Ready for Your Team.
              </span>
            </h2>
            <p>
              We handle sourcing, vetting, onboarding and compliance, so you can focus on end results and delivery.
            </p>
          </div>
          {" "}
          <div className="screening-aside">
            <div className="screening-proof">
              <div>
                <strong>
                  One shortlist. Five layers of review.
                </strong>
                <span>
                  Technology-assisted, practitioner-verified.
                </span>
              </div>
              <a className="btn proof-cta" href={href("/process/talent-lifecycle/")}>
                See our vetting process
              </a>
            </div>
          </div>
          {" "}
        </div>
        {" "}
        <div className="screening-showcase">
          {" "}
          <div className="screening-feature">
            {" "}
            <div className="screening-feature-image">
              <img src={asset("/assets/4986c86b.jpg")} alt="Engineer working on a laptop at his desk" style={{ objectPosition: "38% 30%" }} loading="lazy" decoding="async" />
              <span className="image-label">
                OUR VETTING JOURNEY
              </span>
              <b>
                01 — 05
              </b>
            </div>
            {" "}
            <div className="screening-feature-copy">
              <span className="feature-kicker">
                BUILT AROUND YOUR BRIEF
              </span>
              <h3>
                Five steps. Expert-led.
                <br />
                Only the best make it to our talent pool.
              </h3>
              <p>
                RapidBrains follows a rigorous 5-step vetting process led by industry experts ensuring every talent added to our talent pool passes our standard or requirements pre-set for each role and expertise.
              </p>
              <div className="feature-points">
                <span>
                  ✓ Role-specific evaluation
                </span>
                <span>
                  ✓ Human-led review
                </span>
                <span>
                  ✓ Clear candidate feedback
                </span>
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <div className="screening-steps">
            {" "}
            <article className="screen-step">
              <div className="step-top">
                <span>
                  01
                </span>
                <i>
                  ◎
                </i>
              </div>
              <h3>
                Initial Screening
              </h3>
              <p>
                Review candidate profiles and experience.
              </p>
            </article>
            {" "}
            <article className="screen-step">
              <div className="step-top">
                <span>
                  02
                </span>
                <i>
                  ⌕
                </i>
              </div>
              <h3>
                Technical Evaluation
              </h3>
              <p>
                Conduct structured technical interviews.
              </p>
            </article>
            {" "}
            <article className="screen-step">
              <div className="step-top">
                <span>
                  03
                </span>
                <i>
                  ⌘
                </i>
              </div>
              <h3>
                Communication Test
              </h3>
              <p>
                We check written and verbal communication
              </p>
            </article>
            {" "}
            <article className="screen-step">
              <div className="step-top">
                <span>
                  04
                </span>
                <i>
                  ◇
                </i>
              </div>
              <h3>
                Profile Validation
              </h3>
              <p>
                Verify candidate credentials and employment history.
              </p>
            </article>
            {" "}
            <article className="screen-step">
              <div className="step-top">
                <span>
                  05
                </span>
                <i>
                  ✓
                </i>
              </div>
              <h3>
                RapidBrains Talent
              </h3>
              <p>
                Candidates who pass every step are then added into our talent pool.
              </p>
            </article>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="screening-note">
          <strong>
            <span className="note-mark">
              ✦
            </span>
            {" Human-reviewed. LENS-assisted."}
          </strong>
          <span>
            AI helps us find relevant matches. Experienced people make the final call on every profile we share.
          </span>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
