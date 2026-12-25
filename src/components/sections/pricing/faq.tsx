export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Pricing "}
            <span className="muted-word">
              questions.
            </span>
          </h2>
          <p>
            Short answers about costs, billing and terms.
          </p>
        </div>
        {" "}
        <div className="faq-list" id="faqList">
          {" "}
          <div className="faq-item open">
            <div className="faq-question" role="button" tabIndex={0}>
              Are there any upfront or hidden fees?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. There are no setup fees or charges for profiles and interviews. You pay only once someone starts working for you.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              What does the hourly rate include?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"The professional's pay, vetting, contracts, payroll, taxes, compliance, account management and free replacement. One all-inclusive rate."}
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              How does billing work?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"You receive one invoice per month, in EUR, USD or GBP, covering everyone working with you. Payment terms are "}
              <mark className="ph" title="Sample data, confirm before launch">
                15 days
              </mark>
              .
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              {"What if the hire doesn't work out?"}
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"For contract talent and dedicated teams, we replace them free of charge. Permanent hires carry a "}
              <mark className="ph" title="Sample data, confirm before launch">
                90-day
              </mark>
              {" replacement guarantee."}
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              Can I move a contractor to full-time?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"Yes. After "}
              <mark className="ph" title="Sample data, confirm before launch">
                3 months
              </mark>
              {" you can employ them directly or keep them employed through our EOR."}
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              Do you offer discounts for larger teams?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"Yes. Teams of "}
              <mark className="ph" title="Sample data, confirm before launch">
                5 or more
              </mark>
              {" get volume pricing. Ask for a quote."}
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              How much notice do I need to give?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              <mark className="ph" title="Sample data, confirm before launch">
                Two weeks
              </mark>
              {" for contract talent and "}
              <mark className="ph" title="Sample data, confirm before launch">
                30 days
              </mark>
              {" for dedicated teams. EOR employment ends according to local law."}
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
