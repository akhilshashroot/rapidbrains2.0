export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Hiring by expertise "}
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
              How is expertise different from technology?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Technology is the tool; expertise is the outcome. A cloud migration specialist knows AWS, but has also planned cutovers, managed downtime and handed over a working platform.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How do you verify expertise?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              We review past projects with references, then run a scenario task based on a real problem, such as planning a migration or triaging a security finding.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can a specialist work alongside my team?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Specialists can join your team as hands-on contributors, lead a workstream, or advise your engineers for a set number of hours each week.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I hire for a short, fixed project?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Audits, migrations and integrations are often 4 to 12 weeks. You can extend or wind down at any point.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What do specialists cost?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Rates range from $25 to $108 an hour, depending on where the specialist is based, the expertise and seniority. Security and modernisation work sits at the higher end.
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
