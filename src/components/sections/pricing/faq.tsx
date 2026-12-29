import type { PricingPage } from "@/lib/pricing";

export default function FaqSection({ page: { faq } }: { page: PricingPage }) {
  return (
    <section className="content-section" id="faq">
      <div className="wrap">
        <div className="content-heading">
          <h2>
            {faq.title} <span className="muted-word">{faq.title_muted}</span>
          </h2>
          {faq.intro && <p>{faq.intro}</p>}
        </div>
        <div className="faq-list" id="faqList">
          {faq.items.map(({ question, answer }, i) => (
            <div key={i} className={i === 0 ? "faq-item open" : "faq-item"}>
              <div className="faq-question" role="button" tabIndex={0}>
                {question}
                <span>+</span>
              </div>
              <div className="faq-answer">{answer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
