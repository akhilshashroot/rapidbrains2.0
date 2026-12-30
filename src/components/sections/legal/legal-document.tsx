import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/legal.css";
import type { ReactNode } from "react";
import { LEGAL_DOCUMENTS } from "@/constants/legal";
import { href } from "@/lib/paths";

type Props = {
  path: string;
  /** Headings of the document, for "On this page". */
  sections: { id: string; title: string }[];
  children: ReactNode;
};

/** A legal document, with links to the others beside it. */
export default function LegalDocument({ path, sections, children }: Props) {
  const name = LEGAL_DOCUMENTS.find((document) => document.path === path)!.name;
  const trail = [{ name: "Home", path: "/" }, { name }];
  return (
    <GuidePageFrame trail={trail} current={[]}>
      <section className="rb-hg lg-hero">
        <div className="wrap">
          <Breadcrumbs trail={trail} />
          <h1>{name}</h1>
          <p>
            Questions about this document? Email{" "}
            <a href="mailto:privacy@rapidbrains.com" style={{ color: "#111114" }}>
              privacy@rapidbrains.com
            </a>
          </p>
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
                  {document.name}
                </a>
              ))}
            </div>
            <div className="lg-toc">
              <h4>On this page</h4>
              {sections.map(({ id, title }) => (
                <a key={id} href={`#${id}`}>
                  {title}
                </a>
              ))}
            </div>
          </aside>
          <article className="lg-body">{children}</article>
        </div>
      </section>
    </GuidePageFrame>
  );
}
