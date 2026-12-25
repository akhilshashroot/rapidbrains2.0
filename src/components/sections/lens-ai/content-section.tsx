/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function ContentSectionSection() {
  return (
    <section className="content-section lx-sec">
      {" "}
      <div className="wrap">
        {" "}
        <a className="lx-xlink lx-xlink--img" href={"#"}>
          <img className="lx-xl-bg" src={"https://images.unsplash.com/photo-1681949215173-fe0d15c790c1?auto=format&fit=crop&w=2000&q=75"} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
          {" "}
          <div>
            <span className="lx-tag">
              Works inside Rapid Hire
            </span>
            <b>
              See how Lens powers every step of our recruitment platform.
            </b>
            <small>
              Skill tags on every job, instant matches, automatic scoring and one-click AI screening.
            </small>
          </div>
          {" "}
          <span className="btn">
            Explore Rapid Hire
          </span>
          {" "}
        </a>
        {" "}
      </div>
      {" "}
    </section>
  );
}
