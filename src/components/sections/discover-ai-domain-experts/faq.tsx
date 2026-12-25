export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Hiring AI experts "}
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
            <div className="faq-question">
              How do you assess AI experts?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              We review shipped projects with the candidate, covering data, model choice, evaluation and production results. Then they complete a hands-on task based on a realistic use case.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Are your AI experts aware of the EU AI Act?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Specialists working with EU clients are briefed on risk classes, documentation and human oversight requirements, and governance experts can lead your readiness work.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can you help with a proof of concept and production?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Both. Some clients start with a 4 to 6 week proof of concept; others bring us in to harden an existing model with MLOps, monitoring and evaluation.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What does a typical AI team look like?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              A common setup is an AI engineer, a data engineer and an MLOps engineer, with a domain evaluator for labelling or RLHF. We can add a lead to run the team.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What do AI experts cost?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Rates depend on where the expert is based, the role and seniority, typically from $25 to $108 an hour.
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
