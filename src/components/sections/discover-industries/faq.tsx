export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Hiring by industry "}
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
              How do you check industry experience?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              We verify past projects in your sector through references and a domain interview, for example payment flows for fintech or clinical data handling for healthcare.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can you staff regulated industries?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Talent for banking, insurance, healthcare and energy is briefed on the relevant standards, and we document access, training and approvals for your audit trail.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How are NDAs and data access handled?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Every person signs an NDA and a data processing agreement before access. We can work inside your VPN, virtual desktops or other controlled environments.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Do you follow German and EU standards?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Contracts follow German and EU law, including GDPR. For clients in Germany we support BSI, KRITIS and works council requirements; for the US we support HIPAA and SOC 2.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can I combine industry and technology?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Most searches do: for example, React engineers with fintech experience, or data engineers who have worked with HL7 FHIR.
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
