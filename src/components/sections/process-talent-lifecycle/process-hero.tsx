import { href } from "@/lib/paths";

export default function ProcessHeroSection() {
  return (
    <section className="rb-hg rbh-hero pc-hero" id="process-hero">
      {" "}
      <div className="rbh-glow" />
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-hero-grid pc-hero-grid">
          {" "}
          <div>
            {" "}
            <nav className="rbh-crumb" aria-label="Breadcrumb">
              <a href={href("/")}>
                Home
              </a>
              <span>
                /
              </span>
              <a href={href("/process/talent-lifecycle/")}>
                Process
              </a>
              <span>
                /
              </span>
              <b>
                Talent lifecycle
              </b>
            </nav>
            {" "}
            <h1 className="rbh-h1">
              The complete talent lifecycle.
              <br />
              <span>
                One partner, every stage.
              </span>
            </h1>
            {" "}
            <p className="rbh-hero-copy">
              From talent discovery and technical vetting to onboarding, workforce administration and offboarding, RapidBrains supports every stage of your global hiring journey, through a single partnership.
            </p>
            {" "}
            <div className="rbh-hero-cta">
              <a className="rbh-btn" href="#callback">
                Book a Meeting
              </a>
            </div>
            {" "}
          </div>
          {" "}
          <div className="pc-cyc" role="img" aria-label="Talent lifecycle: Discover, Deploy, Manage, Transition, then back to Discover">
            {" "}
            <svg className="pc-cyc-svg" viewBox="0 0 400 400" aria-hidden="true">
              {" "}
              <defs>
                <linearGradient id="pcCycG" gradientUnits="userSpaceOnUse" x1="350" y1="200" x2="200" y2="350">
                  <stop offset="0" stopColor="#d4d4d8" />
                  <stop offset="1" stopColor="#6e6e74" />
                </linearGradient>
              </defs>
              {" "}
              <circle cx="200" cy="200" r="150" fill="none" stroke="#e6e6ea" strokeWidth="1.5" />
              {" "}
              <g className="pc-cyc-spin">
                <circle cx="200" cy="200" r="150" fill="none" stroke="url(#pcCycG)" strokeWidth="3" strokeLinecap="round" strokeDasharray="240 702.5" />
                <circle cx="350" cy="200" r="5" fill="#111114" />
              </g>
              {" "}
              <g fill="none" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M196 44l7 6-7 6" transform="rotate(45 200 200)" />
                <path d="M196 44l7 6-7 6" transform="rotate(135 200 200)" />
                <path d="M196 44l7 6-7 6" transform="rotate(225 200 200)" />
                <path d="M196 44l7 6-7 6" transform="rotate(315 200 200)" />
              </g>
              {" "}
            </svg>
            {" "}
            <div className="pc-cyc-core">
              <svg className="pc-cyc-mark" viewBox="0 0 356 381" aria-hidden="true">
                <rect x="0" y="0" width="160" height="381" fill="#111114" />
                <circle cx="275" cy="78" r="80" fill="#111114" />
              </svg>
              <b>
                One partner
              </b>
              <span>
                every stage
              </span>
            </div>
            {" "}
            <span className="pc-cyc-n" style={{ left: "50%", top: "12.5%" }}>
              <i style={{ background: "#111114" }} />
              Discover
            </span>
            {" "}
            <span className="pc-cyc-n" style={{ left: "87.5%", top: "50%" }}>
              <i style={{ background: "#111114" }} />
              Deploy
            </span>
            {" "}
            <span className="pc-cyc-n" style={{ left: "50%", top: "87.5%" }}>
              <i style={{ background: "#111114" }} />
              Manage
            </span>
            {" "}
            <span className="pc-cyc-n" style={{ left: "12.5%", top: "50%" }}>
              <i style={{ background: "#111114" }} />
              Transition
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="rbh-statband">
        <div className="hero-stats">
          <div className="hero-stats-row">
            <div className="hero-stat">
              <strong>
                4
                <small>
                  {" stages"}
                </small>
              </strong>
              <span>
                One connected talent lifecycle
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                1
                <small>
                  {" partner"}
                </small>
              </strong>
              <span>
                From sourcing to ongoing workforce support
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                24
                <small>
                  {" hours"}
                </small>
              </strong>
              <span>
                To receive matched talent profiles
              </span>
            </div>
            <div className="hero-stat">
              <strong>
                3
                <small />
              </strong>
              <span>
                Global delivery models: onshore · nearshore · offshore
              </span>
            </div>
          </div>
        </div>
      </div>
      {" "}
    </section>
  );
}
