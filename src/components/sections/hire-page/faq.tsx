import { Inline } from "@/lib/blog/inline";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { ContentTitle } from "./fields";
import { Spaced } from "./spaced";

export default function FaqSection({ faq }: { faq: HireContent["faq"] }) {
  const items = faq.items.filter((i) => filled(i.question, i.answer));
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap">
        {" "}
        {filled(faq.title, faq.title_highlight, faq.intro) ? (
          <div className="content-heading">
            <ContentTitle title={faq.title} highlight={faq.title_highlight} separator="space" />
            {faq.intro ? (
              <p>
                {faq.intro}
              </p>
            ) : null}
          </div>
        ) : null}
        {" "}
        {items.length ? (
          <>
            {faq.categories.length ? (
              <div className="content-tabs" id="faqTabs">
                {faq.categories.map((label, i) => (
                  <button key={i} className={i === 0 ? "content-tab active" : "content-tab"} data-faq={String(i)}>
                    {label}
                  </button>
                ))}
              </div>
            ) : null}
            {" "}
            <div className="faq-list" id="faqList">
              <Spaced items={items}>
                {(item) => (
                  <div className="faq-item" data-tab={String(item.category)}>
                    <div className="faq-question" role="button" tabIndex={0}>
                      {item.question}
                      <span>
                        +
                      </span>
                    </div>
                    <div className="faq-answer">
                      <Inline text={item.answer} />
                    </div>
                  </div>
                )}
              </Spaced>
            </div>
          </>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
