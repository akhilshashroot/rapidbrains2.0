export default function LensSearchSection() {
  return (
    <section className="content-section lx-sec" id="lens-search">
      {" "}
      <div className="wrap lx-two">
        {" "}
        <div className="lx-copy">
          {" "}
          <span className="lx-tag">
            Lens Search
          </span>
          {" "}
          <h2>
            {"Ask in plain English. "}
            <span className="muted-word">
              Lens understands the role.
            </span>
          </h2>
          {" "}
          <p>
            AI talent search starts in plain English. Recruiters describe the role the way you would. Lens pulls out skills, seniority, location and headcount, then widens each skill to the technologies that matter, so strong candidates aren’t missed because of one keyword.
          </p>
          {" "}
          <ul className="lx-points">
            {" "}
            <li>
              <b>
                Skill augmentation.
              </b>
              {" “React” also finds Next.js and React Native experience."}
            </li>
            {" "}
            <li>
              <b>
                Conversational refinement.
              </b>
              {" Narrow by experience or location over a few messages."}
            </li>
            {" "}
            <li>
              <b>
                Ranked by fit.
              </b>
              {" Every result shows which required skills it matches."}
            </li>
            {" "}
          </ul>
          {" "}
        </div>
        {" "}
        <div className="lx-demo">
          {" "}
          <div className="lx-demo-q">
            {" "}
            <span className="sf-eyebrow">
              Try a search
            </span>
            {" "}
            <div className="lx-presets" id="lxPresets" />
            {" "}
          </div>
          {" "}
          <div className="lx-parse" id="lxParse" />
          {" "}
          <div className="lx-bucket" id="lxBucket" />
          {" "}
          <div className="lx-results" id="lxResults" />
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
