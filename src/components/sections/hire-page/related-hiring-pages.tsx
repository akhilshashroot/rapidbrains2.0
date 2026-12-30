import { external, pageLink } from "@/lib/hire/links";
import type { HireContent } from "@/lib/hire/types";

export default function RelatedHiringPagesSection({ related }: { related: HireContent["related"] }) {
  const links = related.links.filter((l) => l.label);
  if (!links.length) return null;
  return (
    <section className="rbh-related" aria-label="Related hiring pages">
      {" "}
      <div className="rbh-wrap">
        <div className="rbh-related-in">
          {related.label ? (
            <span>
              {related.label}
            </span>
          ) : null}
          <div>
            {links.map((link, i) => (
              <a key={i} href={pageLink(link.url)} {...external(link.url)}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      {" "}
    </section>
  );
}
