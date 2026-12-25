export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Hiring by role "}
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
              Which seniority levels can I hire?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Junior, mid-level, senior, lead and principal. Each role page shows sample profiles and rates for every level.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What is each role vetted on?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Beyond tools, we assess the responsibilities of the role: system design for architects, code review and mentoring for tech leads, test strategy for QA, and facilitation for Scrum Masters.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I hire a tech lead together with a team?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Many clients start with a tech lead, then add engineers, QA and a Scrum Master as a dedicated team that the lead runs day to day.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I hire for part-time roles?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Architects, designers and Scrum Masters are often hired for 20 hours a week or less. Engineering roles can also start part-time.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How do rates differ by role?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Rates depend on role, seniority and location. QA and frontend roles start lower; architects, ML engineers and tech leads start higher. Each role page lists sample rates.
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
