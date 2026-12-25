export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Joining "}
            <span className="muted-word">
              questions.
            </span>
          </h2>
          <p>
            Short answers to what candidates ask most.
          </p>
        </div>
        {" "}
        <div className="faq-list" id="faqList">
          {" "}
          <div className="faq-item open">
            <div className="faq-question">
              Is it free to join RapidBrains?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Joining, vetting and placement are free for candidates. Clients pay us, never you.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Do I need to be in a specific country?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. We place talent from 85+ countries. Each role lists the working hours the client needs.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How do I get paid?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Monthly, in your local currency. Contract talent is paid through RapidBrains; full-time roles can be employed through our Employer of Record with local benefits.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What experience do I need?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Usually at least 3 years of commercial experience in your skill and good written and spoken English.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I work part-time?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Many roles are part-time or hourly. Set your availability in your profile and we match you accordingly.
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
