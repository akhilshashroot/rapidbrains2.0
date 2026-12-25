import { href } from "@/lib/paths";

export default function BuildYourTeamWithUsSection() {
  return (
    <section className="ab-paths">
      {" "}
      <div className="wrap ab-paths-grid">
        {" "}
        <a className="ab-path" href="#callback">
          <small>
            For companies
          </small>
          <h3>
            Build your team with us.
          </h3>
          <span>
            Talk to our team
          </span>
        </a>
        {" "}
        <a className="ab-path ab-path--dark" href={href("/jobs/")}>
          <small>
            For talent
          </small>
          <h3>
            Do your best work, anywhere.
          </h3>
          <span>
            See open jobs
          </span>
        </a>
        {" "}
      </div>
      {" "}
    </section>
  );
}
