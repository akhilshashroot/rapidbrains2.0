export default function FaqSection() {
  return (
    <section className="content-section" id="faq">
      {" "}
      <div className="wrap hod-faq-wrap">
        {" "}
        <div className="content-heading">
          <h2>
            {"Healthtech hiring "}
            <span className="muted-word">
              questions.
            </span>
          </h2>
          <p>
            Short answers to what healthtech engineering leaders ask most.
          </p>
        </div>
        {" "}
        <div className="faq-list" id="faqList">
          {" "}
          <div className="faq-item open">
            <div className="faq-question">
              How much does a healthtech engineering team cost with RapidBrains?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"A typical team of 6 for “integrate with ehrs” (a Solutions Architect, 2 Interoperability Engineers, 2 Backend Engineers and a QA & Validation Engineer) costs about $31,200 a month with RapidBrains, compared with roughly $102,100 a month to hire the same team locally in the US. Use the planner above for your own mix."}
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Do your engineers know HL7 and FHIR?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Interoperability engineers are vetted on HL7 v2 messaging, FHIR R4 APIs, SMART on FHIR and common integration engines.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can they work with patient data under HIPAA or GDPR?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. They work inside your access controls under BAA or DPA terms, with least-privilege access to PHI. [confirm]
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Do you support regulated medical software?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Validation and QA engineers work to your quality system, including IEC 62304 and GxP evidence.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Who owns the code and IP?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              You do. Every engineer signs an NDA and IP assignment to your company from day one.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Should we use Hire on Demand or a Dedicated Team?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Use Hire on Demand to add one or two specialists to an existing team. Use a Dedicated Team when you need a full squad with its own lead to own a product or workstream.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Can we hire engineers permanently later?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Convert them to your own payroll, or employ them in their country through Employ Globally without setting up an entity.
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
