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
              for every member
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
            {"Vetted individually, "}
            <span className="muted-word">
              matched as a team.
            </span>
          </h2>
          {" "}
          <ol className="hod-vet-list" id="vetList">
            {" "}
            <li className="on">
              <b>
                Team design
              </b>
              <p>
                LENS maps your roadmap to roles, seniority and the right lead.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Profile & experience screening"}
              </b>
              <p>
                Work history and project depth verified for every member.
              </p>
            </li>
            {" "}
            <li>
              <b>
                Technical assessment
              </b>
              <p>
                Hands-on tasks scored by senior practitioners in each discipline.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Collaboration & communication"}
              </b>
              <p>
                Teamwork, English and remote habits checked in live sessions.
              </p>
            </li>
            {" "}
            <li>
              <b>
                Team fit review
              </b>
              <p>
                We check the mix of skills and seniority before you meet the team.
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
