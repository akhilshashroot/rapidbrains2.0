/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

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
            {"Vetted for the long term, "}
            <span className="muted-word">
              not just the interview.
            </span>
          </h2>
          {" "}
          <ol className="hod-vet-list" id="vetList">
            {" "}
            <li className="on">
              <b>
                Role scorecard
              </b>
              <p>
                LENS turns your brief into a scorecard: skills, seniority, team fit and salary range.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Profile & references"}
              </b>
              <p>
                Work history, project depth and references verified against the scorecard.
              </p>
            </li>
            {" "}
            <li>
              <b>
                Technical assessment
              </b>
              <p>
                Hands-on tasks and architecture discussion, scored by senior practitioners.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Motivation & retention"}
              </b>
              <p>
                Why they want to move, career goals and notice period, checked up front.
              </p>
            </li>
            {" "}
            <li>
              <b>
                Final match review
              </b>
              <p>
                A talent partner checks fit and salary alignment before the shortlist reaches you.
              </p>
            </li>
            {" "}
          </ol>
          {" "}
          <a className="hod-link" href={href("/process/talent-lifecycle/")}>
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
