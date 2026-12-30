/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function DedicatedEngineeringTeamsBuiltAroundYourSection() {
  return (
    <section className="rb-hg rb-hg-none hod-hero">
      {" "}
      <div className="wrap hod-hero-grid">
        {" "}
        <div className="hod-hero-copy">
          {" "}
          <nav className="hod-crumbs" aria-label="Breadcrumb">
            <a href={href("/")}>
              Home
            </a>
            <span>
              /
            </span>
            <a href="#">
              Solutions
            </a>
            <span>
              /
            </span>
            <b>
              Dedicated Teams
            </b>
          </nav>
          {" "}
          <h1>
            {"Dedicated engineering teams, "}
            <span>
              built around your roadmap.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Hire dedicated development teams of vetted, cross-functional engineers from across the globe. Integrated into your workflows, aligned with your product priorities and scalable as your business evolves. We manage talent acquisition, onboarding and workforce administration, while you retain control of your product and technical direction.
          </p>
          {" "}
          <div className="hod-actions">
            {" "}
            <a className="btn" href="#callback">
              Book a Meeting
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="hod-hero-visual">
          {" "}
          <div className="hod-hero-photo">
            <img src={"https://images.unsplash.com/photo-1758691737060-3814f16d5aba?auto=format&fit=crop&w=1200&q=80"} alt="Dedicated engineering team in a sprint planning session" fetchPriority="high" decoding="async" />
          </div>
          {" "}
          <aside className="hod-facts" aria-label="Key facts">
            {" "}
            <div className="hod-facts-head">
              <span>
                Key facts
              </span>
              <span className="hod-dot">
                Teams forming now
              </span>
            </div>
            {" "}
            <dl>
              {" "}
              <div>
                <dt>
                  Team pricing
                </dt>
                <dd>
                  From $3,999
                  <small>
                    /engineer/month
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Team assembled
                </dt>
                <dd>
                  2–3
                  <small>
                    {" weeks"}
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Vetted talent
                </dt>
                <dd>
                  500k+
                  <small>
                    {" in 85+ countries"}
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Hiring fee
                </dt>
                <dd>
                  Zero
                </dd>
              </div>
              {" "}
            </dl>
            {" "}
          </aside>
          {" "}
          <div className="hod-float hod-float--talent">
            <span className="talent-avatar avatar-blue">
              RS
            </span>
            <div>
              <b>
                Team Lead + 5 engineers
              </b>
              <small>
                React · Node.js · AWS
              </small>
            </div>
            <i>
              Shipping
            </i>
          </div>
          {" "}
          <div className="hod-float hod-float--match">
            <b>
              Team kick-off
            </b>
            <small>
              16 days after the brief
            </small>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
