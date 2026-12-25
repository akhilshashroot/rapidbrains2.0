/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function BenefitsSection() {
  return (
    <section className="content-section bn-ben" id="benefits">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              BENEFITS
            </span>
            <h2>
              {"What you get "}
              <span className="muted-word">
                as RapidBrains talent.
              </span>
            </h2>
          </div>
          <p>
            Benefits depend on your engagement type and country. Full-time roles through our EOR include local statutory benefits.
          </p>
        </div>
        {" "}
        <div className="bn-bento">
          {" "}
          <article className="bn-b bn-b--lg">
            <img src={"https://images.unsplash.com/photo-1712904116052-83027d283496?auto=format&fit=crop&w=1400&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            <div>
              <small>
                Pay
              </small>
              <h3>
                On time, every month, in your currency.
              </h3>
              <p>
                Clear rates agreed up front. We handle invoicing and payroll, so you never chase a client for payment.
              </p>
            </div>
          </article>
          {" "}
          <article className="bn-b">
            <span>
              🌍
            </span>
            <h3>
              Work from anywhere
            </h3>
            <p>
              Remote roles with agreed hours and real overlap with your team.
            </p>
          </article>
          {" "}
          <article className="bn-b">
            <span>
              📄
            </span>
            <h3>
              Proper contracts
            </h3>
            <p>
              Compliant contracts, clear terms and IP rules you can understand.
            </p>
          </article>
          {" "}
          <article className="bn-b">
            <span>
              🛡
            </span>
            <h3>
              Local benefits
            </h3>
            <p>
              Full-time roles through our EOR include statutory benefits and paid leave.
            </p>
          </article>
          {" "}
          <article className="bn-b">
            <span>
              📈
            </span>
            <h3>
              Career growth
            </h3>
            <p>
              Move to bigger roles, longer contracts or permanent jobs with clients.
            </p>
          </article>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
