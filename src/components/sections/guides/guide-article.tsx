import { Breadcrumbs } from "./guide-page-frame";
import GuideToc from "./guide-toc";
import { Inline, Paragraphs, linkTarget } from "@/lib/blog/inline";
import type { Guide, GuideBlock } from "@/lib/guides.server";

/** "What it costs" -> "what-it-costs", unique within the page. */
export function chapterIds(titles: string[]) {
  // Ids the page itself uses.
  const used = new Set(["top", "callback", "contact", "nav", "toast", "short"]);
  return titles.map((title) => {
    const base =
      title
        .normalize("NFKD")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "chapter";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "text":
      return <Paragraphs text={block.text} />;
    case "heading":
      return <h3>{block.text}</h3>;
    case "list":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "facts":
      return (
        <div className="gd-facts">
          {block.items.map(({ label, value }, i) => (
            <div key={i}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="gd-table">
          <table>
            <thead>
              <tr>
                {block.columns.map((name, i) => (
                  <th key={i} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([name, ...cells], i) => (
                <tr key={i}>
                  <th scope="row">
                    <Inline text={name} />
                  </th>
                  {cells.map((cell, j) => (
                    <td key={j}>
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "faq":
      return (
        <div className="faq-list">
          {block.items.map(({ question, answer }, i) => (
            <div key={i} className={i === 0 ? "faq-item open" : "faq-item"}>
              <div className="faq-question">
                {question}
                <span>+</span>
              </div>
              <div className="faq-answer">
                <Paragraphs text={answer} />
              </div>
            </div>
          ))}
        </div>
      );
  }
}

type Props = {
  guide: Guide;
  /** Above the title. */
  kicker: string;
  trail: { name: string; path?: string }[];
};

export default function GuideArticle({ guide, kicker, trail }: Props) {
  const { intro, summary, chapters, cta } = guide.content;
  const ids = chapterIds(chapters.map(({ title }) => title));
  const entries = chapters.map(({ title }, i) => ({ id: ids[i], title }));
  const second = cta.link_label ? linkTarget(cta.link_url) : null;

  return (
    <>
      <section className="rb-hg gd-hero">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <div className="gd-kick">
            <b>{kicker}</b>
            <span>
              {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}
            </span>
            {guide.read_minutes && <span>{guide.read_minutes} min read</span>}
          </div>
          <h1>{/[.?!]$/.test(guide.title) ? guide.title : `${guide.title}.`}</h1>
          <p className="gd-lede">{intro || guide.description}</p>
        </div>
      </section>
      <section className="gd-sec">
        <div className="wrap gd-wrap">
          <GuideToc entries={entries} />
          {/* The page script opens and closes the questions below this id. */}
          <article className="gd-body" id="faqList">
            {summary && (
              <div className="gd-tldr">
                <b>The short version</b>
                <Inline text={summary} />
              </div>
            )}
            {chapters.map(({ title, blocks }, i) => (
              <ChapterView key={ids[i]} id={ids[i]} heading={`${i + 1}. ${title}`} blocks={blocks} />
            ))}
            {cta.title && (
              <div className="gd-cta">
                <h3>{cta.title}</h3>
                {cta.text && <p>{cta.text}</p>}
                <a href="#callback">Let’s Connect</a>
                {second && (
                  <a className="ghost" href={second.href}>
                    {cta.link_label}
                  </a>
                )}
              </div>
            )}
          </article>
        </div>
      </section>
    </>
  );
}

function ChapterView({ id, heading, blocks }: { id: string; heading: string; blocks: GuideBlock[] }) {
  return (
    <>
      <h2 id={id}>{heading}</h2>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </>
  );
}
