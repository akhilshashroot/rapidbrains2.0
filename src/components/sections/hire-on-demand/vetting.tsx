/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function VettingSection() {
  return (
    <section className="content-section hod-vet" id="vetting">
      {" "}
      <div className="wrap hod-vet-grid">
        {" "}
        <div className="hod-vet-photo">
          {" "}
          <img src={"https://images.unsplash.com/photo-1690383923011-c63f619f6a5d?auto=format&fit=crop&w=1000&q=85"} alt="Senior engineers reviewing a candidate's code on a laptop" loading="lazy" decoding="async" />
          {" "}
          <div className="hod-vet-badge">
            <b>
              5
            </b>
            <span>
              layers of review
              <br />
              before your shortlist
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <div>
          {" "}
          <span className="eyebrow-small">
            THE RAPIDBRAINS QUALITY FRAMEWORK
          </span>
          {" "}
          <h2>
            {"Vetted by practitioners, "}
            <span className="muted-word">
              not keywords.
            </span>
          </h2>
          {" "}
          <ol className="hod-vet-list" id="vetList">
            {" "}
            <li className="on">
              <b>
                Requirement discovery
              </b>
              <p>
                LENS captures your stack, seniority, time zone and team context in one structured brief.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Profile & experience screening"}
              </b>
              <p>
                Recruiters verify work history, project depth and references against the brief.
              </p>
            </li>
            {" "}
            <li>
              <b>
                Technical assessment
              </b>
              <p>
                Hands-on coding and problem-solving tasks, scored by senior practitioners.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Communication & remote readiness"}
              </b>
              <p>
                English, collaboration and remote-work habits, checked in a live conversation.
              </p>
            </li>
            {" "}
            <li>
              <b>
                Final match review
              </b>
              <p>
                A talent partner checks fit against your brief before the shortlist reaches you.
              </p>
            </li>
            {" "}
          </ol>
          {" "}
          <a className="hod-link" href="#">
            See the full vetting process
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
