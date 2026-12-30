import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/legal.css";
import { Fragment } from "react";
import LegalBlockView from "@/components/sections/legal/legal-block";
import { LEGAL_DOCUMENTS } from "@/constants/legal";
import { Inline, Paragraphs } from "@/lib/blog/inline";
import { getLegalDocuments } from "@/lib/legal-documents";
import { href } from "@/lib/paths";

const slugOf = (path: string) => path.replaceAll("/", "");
const sectionId = (index: number) => `sec-${index + 1}`;

/** The legal document at `path`, with links to the others beside it. */
export default async function LegalDocument({ path }: { path: string }) {
  const documents = await getLegalDocuments();
  const { title, intro, opening, sections } = documents[slugOf(path)];
  const trail = [{ name: "Home", path: "/" }, { name: title }];
  return (
    <GuidePageFrame trail={trail} current={[]}>
      <section className="rb-hg lg-hero">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <h1>{title}</h1>
          {intro && (
            <p>
              <Inline text={intro} />
            </p>
          )}
        </div>
      </section>
      <section className="lg-sec">
        <div className="wrap lg-wrap">
          <aside className="lg-side">
            <div className="lg-docs">
              <h4>Legal documents</h4>
              {LEGAL_DOCUMENTS.map((document) => (
                <a
                  key={document.path}
                  href={href(document.path)}
                  className={document.path === path ? "on" : undefined}
                  aria-current={document.path === path ? "page" : undefined}
                >
                  {documents[slugOf(document.path)].title}
                </a>
              ))}
            </div>
            <div className="lg-toc">
              <h4>On this page</h4>
              {sections.map((section, i) => (
                <a key={i} href={`#${sectionId(i)}`}>
                  {section.title}
                </a>
              ))}
            </div>
          </aside>
          <article className="lg-body">
            <Paragraphs text={opening} />
            {sections.map((section, i) => (
              <Fragment key={i}>
                <h2 id={sectionId(i)}>{section.title}</h2>
                {section.blocks.map((block, j) => (
                  <LegalBlockView key={j} block={block} />
                ))}
              </Fragment>
            ))}
          </article>
        </div>
      </section>
    </GuidePageFrame>
  );
}
