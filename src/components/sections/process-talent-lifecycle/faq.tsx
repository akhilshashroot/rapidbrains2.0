export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Process "}
            <span className="muted-word">
              questions.
            </span>
          </h2>
          <p>
            Short answers to what teams ask most.
          </p>
        </div>
        {" "}
        <div className="faq-list" id="faqList">
          {" "}
          <div className="faq-item open">
            <div className="faq-question" role="button" tabIndex={0}>
              Can I use only one stage?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Use one stage, such as Discover for hiring or Manage for payroll, or all four. Most teams start with Discover and Deploy and add the rest as they grow.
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
              {"We find a replacement free of charge, with a 5-day handover overlap so work doesn't stop."}
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              Who employs the talent?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              For contract and EOR engagements, RapidBrains is the employer of record and handles contracts, payroll, taxes and benefits, while you direct the day-to-day work and we help you manage your hire. Permanent hires join your own payroll.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              Can I convert a contractor to a permanent hire?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"Yes. After "}
              <mark className="ph" title="Sample data, confirm before launch">
                3 months
              </mark>
              {" you can move a contractor to your payroll or keep them employed through our EOR."}
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              How is my code and data protected?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Every engagement includes an NDA and IP assignment, GDPR-ready data processing terms, and full access removal on the last day.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question" role="button" tabIndex={0}>
              Which countries do you cover?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              We hire and employ talent in 85+ countries, with payroll and local compliance handled in each.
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
