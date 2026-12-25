import { href } from "@/lib/paths";

export default function GrowWithonePartnerSection() {
  return (
    <section className="content-section sf-grow">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-split-head">
          <div>
            <h2>
              Grow with
              <br />
              one partner.
            </h2>
            <p>
              From first engineer to global team, without switching vendors.
            </p>
          </div>
          <p className="hod-split-aside">
            Every step uses the same vetted network, contracts and invoice.
          </p>
        </div>
        {" "}
        <ol className="sf-path">
          {" "}
          <li>
            <em>
              Pre-seed
            </em>
            <b>
              First engineer
            </b>
            <p>
              A full-stack engineer and fractional CTO to validate the idea.
            </p>
            <a href="#">
              Hire on Demand
            </a>
          </li>
          {" "}
          <li>
            <em>
              Seed
            </em>
            <b>
              MVP pod
            </b>
            <p>
              A small senior team that ships weekly.
            </p>
            <a href={href("/dedicated-teams/")}>
              Dedicated Teams
            </a>
          </li>
          {" "}
          <li>
            <em>
              Series A
            </em>
            <b>
              Dedicated team
            </b>
            <p>
              A managed team with its own tech lead to scale the product.
            </p>
            <a href={href("/dedicated-teams/")}>
              Dedicated Teams
            </a>
          </li>
          {" "}
          <li>
            <em>
              Series B+
            </em>
            <b>
              {"Permanent & global"}
            </b>
            <p>
              Permanent leaders and employees in 85+ countries, no entities needed.
            </p>
            <a href={href("/employ-globally/")}>
              Hire Permanently · Employ Globally
            </a>
          </li>
          {" "}
        </ol>
        {" "}
      </div>
      {" "}
    </section>
  );
}
