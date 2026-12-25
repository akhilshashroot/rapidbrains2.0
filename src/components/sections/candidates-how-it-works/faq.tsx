export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Process "}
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
              How long does the whole process take?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Usually 2–3 weeks from application to your first client introduction. Vetting itself takes 5–10 days, depending on your availability.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I retake the vetting if I don’t pass?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. You can reapply after 6 months [confirm], and we share feedback on what to improve.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Do I need to repeat vetting for each job?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              No. You are vetted once. Your results stay on your profile and count for every future role.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Who will I speak with during vetting?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              A recruiter for the communication check and a senior engineer in your field for the technical interview.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What happens if a client doesn’t select me?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Nothing is lost. You stay in the network and we keep matching you to new roles that fit your profile.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Who do I contact once I start a role?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Your talent partner. They check in regularly and help with contracts, pay, leave and any issues with the client.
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
