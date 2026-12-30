import { href } from "@/lib/paths";

export default function TheIntelligenceBehindEveryRapidbrainsShortlistSection() {
  return (
    <section className="rb-hg hod-hero lx-hero">
      {" "}
      <div className="wrap lx-hero-grid">
        {" "}
        <div>
          {" "}
          <nav className="hod-crumbs" aria-label="Breadcrumb">
            <a href={href("/")}>
              Home
            </a>
            <span>
              /
            </span>
            <a href="#">
              Products
            </a>
            <span>
              /
            </span>
            <b>
              Lens AI
            </b>
          </nav>
          {" "}
          <h1>
            {"The intelligence behind "}
            <span>
              every RapidBrains shortlist.
            </span>
          </h1>
          {" "}
          <p className="hod-lede">
            Lens AI is our in-house talent intelligence engine for AI talent matching. It reads, matches, scores and screens talent against your exact requirements, and our recruiters review every profile before it reaches you.
          </p>
          {" "}
          <div className="hod-hero-ctas">
            <a className="btn" href="#callback">
              Book a Meeting
            </a>
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className="lx-console" aria-label="Example of Lens AI matching a role">
          {" "}
          <div className="lx-c-top">
            <span className="lx-dots">
              <i />
              <i />
              <i />
            </span>
            <b>
              Lens AI
            </b>
            <span className="lx-live">
              Matching
            </span>
          </div>
          {" "}
          <div className="lx-c-q">
            <span>
              ⌕
            </span>
            <em id="lxHeroQ" />
            <i className="lx-caret" />
          </div>
          {" "}
          <div className="lx-c-chips" id="lxHeroChips" />
          {" "}
          <div className="lx-c-list" id="lxHeroList" />
          {" "}
          <div className="lx-c-foot">
            <small>
              Sample data for illustration
            </small>
            <span id="lxHeroCount" />
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
