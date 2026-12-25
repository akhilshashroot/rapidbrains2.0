export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Lens AI "}
            <span className="muted-word">
              questions.
            </span>
          </h2>
          <p>
            What clients ask about our screening technology.
          </p>
        </div>
        {" "}
        <div className="faq-list" id="faqList">
          {" "}
          <div className="faq-item open">
            <div className="faq-question">
              Does AI decide who I hire?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. Lens finds, scores and screens candidates; a RapidBrains recruiter reviews every profile before it reaches you, and you make the final decision.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How is the match score calculated?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              It weighs skill match (70%), relevant experience (20%), education and certifications (5%) and career stability (5%) against your job description, and explains matched and missing skills.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What happens in the AI screening interview?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              The candidate gets a private link, chooses a time, and answers five role-specific questions by voice. We receive the transcript, summary and scorecard for recruiter review.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I see the resumes in a consistent format?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Every profile is rebuilt into the RapidBrains format, so you compare candidates on the same structure.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Is Lens AI a third-party tool?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. Lens AI is proprietary software built and maintained by our own engineering team. It uses selected AI services for language and voice processing.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Does Lens only search your existing talent pool?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. When the right person isn’t in our network yet, Lens builds targeted searches across public professional and developer profiles.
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
