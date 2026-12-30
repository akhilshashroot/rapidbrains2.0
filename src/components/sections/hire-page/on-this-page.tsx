import type { shownSections } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";

const LINKS: [keyof HireContent["subnav"], string][] = [
  ["why", "#why-rapidbrains"],
  ["profiles", "#profiles"],
  ["how", "#how"],
  ["vetting", "#vetting"],
  ["rates", "#rates"],
  ["models", "#models"],
  ["time_zones", "#time-zones"],
  ["germany", "#germany"],
  ["guide", "#guide"],
  ["faq", "#faq"],
];

/** Links to the sections that have a label and are on the page. */
export default function OnThisPageSection({
  subnav,
  shown,
}: {
  subnav: HireContent["subnav"];
  shown: ReturnType<typeof shownSections>;
}) {
  const links = LINKS.filter(([key]) => subnav[key] && shown[key]);
  if (!links.length) return null;
  return (
    <nav className="rbh-subnav" aria-label="On this page">
      <div className="rbh-subnav-in">
        {links.map(([key, target]) => (
          <a key={key} href={target}>
            {subnav[key]}
          </a>
        ))}
      </div>
    </nav>
  );
}
