export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Hiring by technology "}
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
              Which technologies can I hire for?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Every major language, framework, cloud and platform, plus 500+ niche skills. If a technology isn’t listed here, tell us and we’ll match you from the wider network.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How fast can someone start?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Talent can be onboarded within 24 hours of your brief: matched with pre-vetted, available profiles, interviewed the same day, and set up with contract, NDA and access by hour 24.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What does it cost?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Rates are all-inclusive and range from $25 to $108 an hour, depending on where the talent is based, the technology and seniority. Each technology page shows sample rates by seniority.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How are developers vetted for a specific technology?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Every profile passes our 5-stage vetting, including a hands-on technical assessment in that technology, scored by senior practitioners.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I hire for several technologies at once?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Hire individuals on demand, or build a dedicated team that covers your full stack with its own tech lead.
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
