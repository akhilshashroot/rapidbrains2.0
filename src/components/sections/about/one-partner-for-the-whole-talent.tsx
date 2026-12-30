import { href } from "@/lib/paths";

export default function OnePartnerForTheWholeTalentSection() {
  return (
    <section className="content-section ab-what">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              WHAT WE DO
            </span>
            <h2>
              {"One partner "}
              <span className="muted-word">
                for the whole talent lifecycle.
              </span>
            </h2>
          </div>
          <p>
            Discover, deploy, manage and transition talent, with one contract and one invoice.
          </p>
        </div>
        {" "}
        <div className="ab-what-grid">
          {" "}
          <a className="ab-w ab-w--dark" href={href("/lens-ai/")}>
            <small>
              Powered by
            </small>
            <h3>
              Lens AI
            </h3>
            <p>
              AI-assisted sourcing and vetting that turns a brief into a shortlist, checked by people.
            </p>
            <span>
              Explore Lens AI
            </span>
          </a>
          {" "}
          <a className="ab-w" href={href("/hire-on-demand/")}>
            <small>
              01
            </small>
            <h3>
              Hire on Demand
            </h3>
            <p>
              Contract talent onboarded within 24 hours of your brief.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
          <a className="ab-w" href={href("/dedicated-teams/")}>
            <small>
              02
            </small>
            <h3>
              Dedicated Teams
            </h3>
            <p>
              Cross-functional teams for long-term work.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
          <a className="ab-w" href={href("/hire-permanently/")}>
            <small>
              03
            </small>
            <h3>
              Hire Permanently
            </h3>
            <p>
              Permanent hires for a one-time 9% fee.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
          <a className="ab-w" href={href("/employ-globally/")}>
            <small>
              04
            </small>
            <h3>
              Employer of Record
            </h3>
            <p>
              Employ talent abroad, starting from $199/month.
            </p>
            <span>
              Learn more
            </span>
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
