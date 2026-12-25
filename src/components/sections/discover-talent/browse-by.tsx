import { href } from "@/lib/paths";

export default function BrowseBySection() {
  return (
    <nav className="rb-bbnav" aria-label="Browse by">
      <div className="wrap rb-bbnav-in">
        <span>
          Browse by
        </span>
        <div className="rb-bbnav-links">
          <a href={href("/discover/talent/")} className="active" aria-current="page">
            Talent
          </a>
          <a href={href("/discover/technology/")}>
            Technology
          </a>
          <a href={href("/discover/roles/")}>
            Role
          </a>
          <a href={href("/discover/expertise/")}>
            Expertise
          </a>
          <a href={href("/discover/industries/")}>
            Industry
          </a>
          <a href={href("/discover/ai-domain-experts/")}>
            AI Domain Experts
          </a>
        </div>
      </div>
    </nav>
  );
}
