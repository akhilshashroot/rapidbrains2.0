export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Frequently Asked "}
            <span className="muted-word">
              Questions
            </span>
          </h2>
          <p>
            Answers about RapidBrains, candidate credibility, workforce management, vetting and pricing.
          </p>
        </div>
        {" "}
        <div className="content-tabs" id="faqTabs">
          <button className="content-tab active" data-faq="0">
            Candidate Credibility
          </button>
          <button className="content-tab" data-faq="1">
            Workforce Management
          </button>
          <button className="content-tab" data-faq="2">
            {"Vetting & Matching"}
          </button>
          <button className="content-tab" data-faq="3">
            {"Pricing & Costs"}
          </button>
        </div>
        {" "}
        <div className="faq-list" id="faqList">
          {" "}
          <div className="faq-item open">
            <div className="faq-question">
              What is RapidBrains?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              RapidBrains is a technology talent platform. We source, screen and match technology professionals to your requirements, and support you through onboarding and beyond.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How is RapidBrains different from a typical recruitment agency?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              We focus on fit, not volume. Every shortlist is created through a structured process, LENS-assisted matching and review by our team, so you meet candidates who match your requirement.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Who makes the final hiring decision?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              You do. We recommend you interview and decide.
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
