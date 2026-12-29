/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function EmployAnyoneAnywhereWithoutALocalSection() {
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
              Employer of Record
            </b>
          </nav>
          {" "}
          <h1>
            {"Employ anyone, anywhere, "}
            <span>
              without a local entity.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Our global Employer of Record service employs your chosen hire in their country, compliantly, so you can hire employees abroad without a local entity. We run the contract, payroll, taxes and benefits, and help you manage your hire. You direct the work and pay one flat monthly fee.
          </p>
          {" "}
          <div className="hod-actions">
            {" "}
            <a className="btn" href="#callback">
              Book a Call
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="hod-hero-visual">
          {" "}
          <div className="hod-hero-photo">
            <img src={"https://images.unsplash.com/photo-1758518730327-98070967caab?auto=format&fit=crop&w=1200&q=80"} alt="Global team meeting on a video call" fetchPriority="high" decoding="async" />
          </div>
          {" "}
          <aside className="hod-facts" aria-label="Key facts">
            {" "}
            <div className="hod-facts-head">
              <span>
                Key facts
              </span>
              <span className="hod-dot">
                Onboarding open
              </span>
            </div>
            {" "}
            <dl>
              {" "}
              <div>
                <dt>
                  EOR fee
                </dt>
                <dd>
                  From $199
                  <small>
                    /employee/month
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Onboarding
                </dt>
                <dd>
                  5–10
                  <small>
                    {" working days"}
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Countries
                </dt>
                <dd>
                  85+
                  <small>
                    {" with local contracts"}
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  Minimum
                </dt>
                <dd>
                  10
                  <small>
                    {" employees to start"}
                  </small>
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
                Senior Data Engineer
              </b>
              <small>
                Lisbon, Portugal · onboarded
              </small>
            </div>
            <i>
              Active
            </i>
          </div>
          {" "}
          <div className="hod-float hod-float--match">
            <b>
              Contract signed
            </b>
            <small>
              6 days after the request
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
