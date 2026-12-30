export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"AI domain experts "}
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
          <div className="faq-item open">
            <div className="faq-question">
              What do AI domain experts do?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              They write prompts and model answers, review and grade AI outputs against your rubrics, label data and flag errors in their field, so your model learns from people who know the subject.
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question">
              How do you vet domain experts?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              We check degrees, licences and work history, then run a paid trial task in their field, graded by a senior reviewer, before they join a project.
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question">
              Can experts work with our guidelines and tools?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Experts are trained on your guidelines and rubrics and work in your labelling or evaluation tool. A RapidBrains lead checks quality throughout the project. [confirm]
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question">
              Do you have experts who work in German and other languages?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. We have native speakers in German, French, Spanish and other languages, including legal and medical experts who work in those languages. [confirm language list]
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question">
              What do domain experts cost?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Experts are paid by the hour or by the task. The rate depends on the field, the expert’s credentials and where they are based, and is agreed before work starts.
            </div>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
