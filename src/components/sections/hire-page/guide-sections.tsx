import { BlogSectionView } from "@/components/blog/blog-sections";
import { Inline, Paragraphs } from "@/lib/blog/inline";
import type { LabelledItem } from "@/lib/blog/types";
import type { GuideSection } from "@/lib/hire/types";

function Items({ items }: { items: LabelledItem[] }) {
  return items.map((item, i) => (
    <li key={i}>
      {item.label ? (
        <>
          <b>
            <Inline text={item.label} />
          </b>{" "}
        </>
      ) : null}
      <Inline text={item.text} />
    </li>
  ));
}

const NO_ANCHORS = new Map<string, string>();

/**
 * One section of the hiring guide. Types the hand-built guide already has a design for keep that
 * design; the rest use the blog's markup, styled for this page in src/styles/hire-guide.css.
 */
export function GuideSectionView({ section }: { section: GuideSection }) {
  switch (section.type) {
    case "heading": {
      // The guide's title is the page's H2, so its headings sit one level below the blog's.
      const Tag = section.level === 3 ? "h4" : "h3";
      return (
        <Tag id={section.anchor}>
          {section.number ? <em>{section.number.padStart(2, "0")}</em> : null}
          {section.number ? " " : null}
          <Inline text={section.text} />
        </Tag>
      );
    }

    case "takeaways":
      return (
        <div className="rbh-take">
          <strong>{section.title}</strong>
          <ul>
            <Items items={section.items} />
          </ul>
        </div>
      );

    case "list":
      return section.style === "steps" ? (
        <ol className="rbh-steps5">
          <Items items={section.items} />
        </ol>
      ) : (
        <ul className="rbh-check">
          <Items items={section.items} />
        </ul>
      );

    case "questions":
      return (
        <div className="rbh-iq">
          {section.items.map((qa, i) => (
            <details key={i}>
              <summary>
                <Inline text={qa.question} />
              </summary>
              <Paragraphs text={qa.answer} />
            </details>
          ))}
        </div>
      );

    case "definitions":
      return (
        <div className="rbh-g2">
          {section.items.map((item, i) => (
            <div key={i}>
              <h4>
                <Inline text={item.title} />
              </h4>
              <Paragraphs text={item.text} />
            </div>
          ))}
        </div>
      );

    case "columns":
      return (
        <div className="rbh-g2">
          {section.items.map((column, i) => (
            <div className="rbh-gbox" key={i}>
              <h4>{column.title}</h4>
              <ul className="rbh-check">
                {column.points.map((point, j) => (
                  <li key={j}>
                    <Inline text={point} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "flags":
      return (
        <ul className="rbh-flags">
          <Items items={section.items} />
        </ul>
      );

    case "chips":
      return (
        <div className="rbh-chips">
          {section.items.map((item, i) => (
            <span key={i} className="rbh-chip">
              {item.text}
            </span>
          ))}
        </div>
      );

    case "jd":
      // public/js/hire-page.js copies the text of #jdText.
      return (
        <div className="rbh-jd" id="jdText">
          {section.items.map((item, i) => (
            <p key={i}>
              {item.label ? (
                <>
                  <b>{item.label}</b>{" "}
                </>
              ) : null}
              <Inline text={item.text} />
            </p>
          ))}
          <button type="button" className="rbh-btn rbh-btn--sm" id="copyJD">
            {section.copy_label}
          </button>
        </div>
      );

    default:
      return <BlogSectionView section={section} anchors={NO_ANCHORS} faqIndex={-1} />;
  }
}
