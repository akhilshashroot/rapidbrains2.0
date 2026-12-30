import "@/styles/site/footer.css";
import { LEGAL_DOCUMENTS } from "@/constants/legal";
import { href } from "@/lib/paths";

const NETWORKS = ["LinkedIn", "X", "YouTube", "Facebook", "Instagram"];

/** Under the newsletter form. The addresses of the profiles are still to come. */
export function SocialLinks() {
  return (
    <div className="rb-social" role="group" aria-label="Social media">
      {NETWORKS.map((name) => (
        <a key={name} href="#" target="_blank" rel="noopener">
          {name}
        </a>
      ))}
    </div>
  );
}

/** The bottom row of the footer. */
export function LegalLinks() {
  return (
    <div className="footer-bottom">
      <span className="rb-legal-links" style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px" }}>
        {LEGAL_DOCUMENTS.map(({ name, path }) => (
          <a key={path} href={href(path)} style={{ color: "inherit" }}>
            {name}
          </a>
        ))}
      </span>
    </div>
  );
}
