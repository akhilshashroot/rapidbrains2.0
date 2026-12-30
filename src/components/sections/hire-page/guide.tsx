import { plainText } from "@/lib/blog/inline";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { Kicker } from "./fields";
import { GuideSectionView } from "./guide-sections";

/** The hiring guide: an article built from sections in Grow, with its H2 headings as contents. */
export default function GuideSection({ guide }: { guide: HireContent["guide"] }) {
  if (!guide.sections.length) return null;
  const toc = guide.sections.flatMap((s) =>
    s.type === "heading" && s.level === 2 && plainText(s.text) ? [{ id: s.anchor, text: plainText(s.text) }] : [],
  );
  const box = filled(guide.toc_cta_title, guide.toc_cta_text, guide.toc_cta_label);
  const aside = filled(guide.kicker, toc) || box;
  return (
    <section className="rbh-sec rbh-sec--soft" id="guide">
      {" "}
      <div className="rbh-wrap rbh-guide">
        {" "}
        {aside ? (
          <aside className="rbh-toc" aria-label="Hiring guide contents">
            {" "}
            <Kicker text={guide.kicker} />
            {" "}
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`}>
                {t.text}
              </a>
            ))}
            {" "}
            {box ? (
              <div className="rbh-toc-cta">
                {guide.toc_cta_title ? (
                  <b>
                    {guide.toc_cta_title}
                  </b>
                ) : null}
                {guide.toc_cta_text ? (
                  <span>
                    {guide.toc_cta_text}
                  </span>
                ) : null}
                {guide.toc_cta_label ? (
                  <a className="rbh-btn rbh-btn--light rbh-btn--sm" href="#callback">
                    {guide.toc_cta_label}
                  </a>
                ) : null}
              </div>
            ) : null}
            {" "}
          </aside>
        ) : null}
        {" "}
        <article className="rbh-art">
          {" "}
          {guide.meta ? (
            <span className="rbh-kicker">
              {guide.meta}
            </span>
          ) : null}
          {" "}
          {guide.title ? <h2>{guide.title}</h2> : null}
          {" "}
          {filled(guide.byline_initials, guide.byline_text) ? (
            <p className="rbh-byline">
              {guide.byline_initials ? (
                <b>
                  {guide.byline_initials}
                </b>
              ) : null}
              {guide.byline_text ? (guide.byline_initials ? ` ${guide.byline_text}` : guide.byline_text) : null}
            </p>
          ) : null}
          {" "}
          {guide.sections.map((section) => (
            <GuideSectionView key={section.id} section={section} />
          ))}
          {" "}
        </article>
        {" "}
      </div>
      {" "}
    </section>
  );
}
