import "@/styles/site/footer.css";
import { LEGAL_DOCUMENTS } from "@/constants/legal";
import { href } from "@/lib/paths";

const NETWORKS = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/rapidbrains" },
  { name: "X", url: "https://x.com/rapidbrains" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCA0r0At5LeSDxqQ52POEpgQ" },
  { name: "Facebook", url: "https://www.facebook.com/rapidbrains" },
  { name: "Instagram", url: "https://www.instagram.com/_rapidbrains/" },
];

/** Under the newsletter form. */
export function SocialLinks() {
  return (
    <div className="rb-social" role="group" aria-label="Social media">
      {NETWORKS.map(({ name, url }) => (
        <a key={name} href={url} target="_blank" rel="noopener">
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
