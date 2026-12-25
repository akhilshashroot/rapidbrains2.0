export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Job seeker "}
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
              Do I need to pass vetting before I apply?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. You can apply to any open role. If you are not yet vetted, your application starts our 5-stage vetting, and you only do it once for every future role.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Are these jobs fully remote?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Most roles are remote. Each job shows the time-zone overlap the client expects, for example four shared hours with CET or US Eastern.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How will I be paid?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Contract talent is paid monthly in local currency. Full-time roles can be employed through our Employer of Record, with local payroll and statutory benefits.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How long does the process take?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Vetting usually takes 5–10 days. After that, many roles move from first interview to offer within one to two weeks.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Is there a fee to join or apply?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. RapidBrains is free for candidates. Clients pay us, never you.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What if I don’t see a role that fits?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Create your profile and set job alerts. Our talent partners match you as new roles open, often before they are posted.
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
