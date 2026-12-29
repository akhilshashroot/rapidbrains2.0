/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import type { BlogSection } from "@/lib/blog/types";
import { imageSrc } from "@/lib/paths";
import { Inline, Paragraphs, linkTarget } from "@/lib/blog/inline";

/**
 * One renderer per section type. The markup and class names are the hand-built posts' own
 * (bp-takeaways, bp-table, bp-feats, faq-list, ...), so the site's CSS and blog script apply as is.
 */

function Link({ url, className, children }: { url: string; className?: string; children: React.ReactNode }) {
  const target = linkTarget(url);
  if (!target) return <span className={className}>{children}</span>;
  return (
    <a
      className={className}
      href={target.href}
      {...(target.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function LabelledText({ label, text }: { label?: string | null; text: string }) {
  return (
    <>
      {label ? (
        <b>
          <Inline text={label} />
        </b>
      ) : null}
      {label ? " " : null}
      <Inline text={text} />
    </>
  );
}

export function BlogSectionView({
  section,
  anchors,
  faqIndex,
}: {
  section: BlogSection;
  /** In-page anchors for the H3 titles of "definitions" sections, keyed by "<section id>:<item index>". */
  anchors: Map<string, string>;
  /** Whether this is the first FAQ section (the site script binds #faqList). */
  faqIndex: number;
}) {
  switch (section.type) {
    case "takeaways":
      return (
        <div className="bp-takeaways">
          <span className="sf-eyebrow">{section.title}</span>
          <ul>
            {section.items.map((item, i) => (
              <li key={i}>
                <LabelledText {...item} />
              </li>
            ))}
          </ul>
        </div>
      );

    case "lede":
      return (
        <p className="bp-lede">
          <Inline text={section.text} />
        </p>
      );

    case "heading": {
      const Tag = section.level === 3 ? "h3" : "h2";
      return (
        <Tag id={section.anchor}>
          {section.number ? <em>{section.number.padStart(2, "0")}</em> : null}
          {section.number ? " " : null}
          <Inline text={section.text} />
        </Tag>
      );
    }

    case "paragraph":
      // A blank line in the editor starts a new paragraph.
      return <Paragraphs text={section.text} />;

    case "list": {
      const items = section.items.map((item, i) => (
        <li key={i}>
          <LabelledText {...item} />
        </li>
      ));
      return section.style === "steps" ? <ol className="bp-steps">{items}</ol> : <ul className="bp-ul">{items}</ul>;
    }

    case "checklist":
      return (
        <div className="bp-check">
          <b>
            <Inline text={section.title} />
          </b>
          <ul>
            {section.items.map((item, i) => (
              <li key={i}>
                <LabelledText {...item} />
              </li>
            ))}
          </ul>
        </div>
      );

    case "table": {
      const last = section.columns.length - 1;
      return (
        <div className="bp-table-wrap">
          <table className="bp-table">
            {section.caption ? (
              <caption>
                <Inline text={section.caption} />
              </caption>
            ) : null}
            <thead>
              <tr>
                {section.columns.map((c, i) => (
                  <th key={i} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => {
                    const content = <Inline text={cell} />;
                    if (c === 0 && section.row_headers) {
                      return (
                        <th key={c} scope="row">
                          {content}
                        </th>
                      );
                    }
                    return <td key={c}>{section.highlight_last && c === last ? <b>{content}</b> : content}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "cards":
      return (
        <div className="bp-feats">
          {section.items.map((item, i) => (
            <div key={i}>
              <b>
                <Inline text={item.title} />
              </b>
              <Paragraphs text={item.text} />
            </div>
          ))}
        </div>
      );

    case "definitions":
      return (
        <div className="bp-defs">
          {section.items.map((item, i) => (
            <div className="bp-def" key={i}>
              <h3 id={anchors.get(`${section.id}:${i}`)}>
                <Inline text={item.title} />
              </h3>
              <Paragraphs text={item.text} />
            </div>
          ))}
        </div>
      );

    case "questions":
      return (
        <div className="bp-qs">
          {section.items.map((item, i) => (
            <div key={i}>
              <em>Q{i + 1}</em>
              <b>
                <Inline text={item.question} />
              </b>
              <Paragraphs text={item.answer} />
            </div>
          ))}
        </div>
      );

    case "callout":
      return (
        <div className={section.tone === "warn" ? "bp-callout bp-callout--warn" : "bp-callout bp-callout--info"}>
          <b>
            <Inline text={section.title} />
          </b>
          <Paragraphs text={section.text} />
        </div>
      );

    case "quote":
      return (
        <blockquote className="bp-quote">
          <Inline text={section.text} />
          {section.cite ? (
            <cite className="bp-quote-cite">
              <Inline text={section.cite} />
            </cite>
          ) : null}
        </blockquote>
      );

    case "cta":
      return (
        <aside className="bp-cta-inline">
          <div>
            <b>
              <Inline text={section.title} />
            </b>
            {section.text ? (
              <span>
                <Inline text={section.text} />
              </span>
            ) : null}
          </div>
          <Link className="btn" url={section.button_url}>
            {section.button_label}
          </Link>
        </aside>
      );

    case "also_read":
      return (
        <aside className="bp-also">
          <span>Also read</span>
          <Link url={section.url}>
            <Inline text={section.title} />
          </Link>
        </aside>
      );

    case "image":
      return (
        <figure className="bp-figure">
          <img
            src={imageSrc(section.url)}
            alt={section.alt}
            width={section.width ?? undefined}
            height={section.height ?? undefined}
            loading="lazy"
            decoding="async"
          />
          {section.caption ? (
            <figcaption>
              <Inline text={section.caption} />
            </figcaption>
          ) : null}
        </figure>
      );

    case "faq":
      return (
        <>
          <h2 id={faqIndex === 0 ? "faq" : undefined}>
            <Inline text={section.title} />
          </h2>
          <div className="faq-list bp-faq" id={faqIndex === 0 ? "faqList" : undefined}>
            {section.items.map((item, i) => (
              <div className={i === 0 ? "faq-item open" : "faq-item"} key={i}>
                <div className="faq-question">
                  <Inline text={item.question} />
                  <span aria-hidden="true">+</span>
                </div>
                <div className="faq-answer">
                  <Paragraphs text={item.answer} />
                </div>
              </div>
            ))}
          </div>
        </>
      );

    default:
      return null; // a section type this build does not know yet is left out
  }
}
