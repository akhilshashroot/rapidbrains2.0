export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Browsing talent "}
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
              How are profiles vetted?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Every person passes 5-stage vetting: CV and identity checks, a technical assessment, a live coding or case interview, an English and communication review, and reference checks.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How up to date is availability?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Availability is confirmed with each person at least weekly. Profiles marked “Available now” have confirmed they can start within 48 hours.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I interview someone before hiring?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. You can interview any shortlisted profile, usually on the same or next working day, in your own format.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Is there a trial or replacement guarantee?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Every engagement starts with a risk-free trial period. If the fit isn’t right, we replace the person at no extra cost.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              What do the rates include?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Hourly rates are all-inclusive: salary, benefits, local compliance, equipment and our fee. There are no placement or setup charges.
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
