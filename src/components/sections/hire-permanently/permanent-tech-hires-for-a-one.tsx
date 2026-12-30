/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function PermanentTechHiresForAOneSection() {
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
              Hire Permanently
            </b>
          </nav>
          {" "}
          <h1>
            {"Permanent tech hires, "}
            <span>
              for a one-time 9% fee.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            We find, vet and help you hire full-time developers, permanent engineers, specialists and technology leaders for your own payroll. You get a shortlist in days and pay only when your hire starts.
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
            <img src={"https://images.unsplash.com/photo-1739285452621-59d92842fcc8?auto=format&fit=crop&w=1200&q=80"} alt="Hiring manager interviewing a candidate" fetchPriority="high" decoding="async" />
          </div>
          {" "}
          <aside className="hod-facts" aria-label="Key facts">
            {" "}
            <div className="hod-facts-head">
              <span>
                Key facts
              </span>
              <span className="hod-dot">
                Shortlists in days
              </span>
            </div>
            {" "}
            <dl>
              {" "}
              <div>
                <dt>
                  Placement fee
                </dt>
                <dd>
                  9%
                  <small>
                    {" of annual gross salary, one-time"}
                  </small>
                </dd>
              </div>
              {" "}
              <div>
                <dt>
                  First shortlist
                </dt>
                <dd>
                  3–5
                  <small>
                    {" working days"}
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
                  Upfront fee
                </dt>
                <dd>
                  None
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
                Engineering Manager
              </b>
              <small>
                Berlin · offer accepted
              </small>
            </div>
            <i>
              Hired
            </i>
          </div>
          {" "}
          <div className="hod-float hod-float--match">
            <b>
              Shortlist sent
            </b>
            <small>
              4 days after the brief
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
