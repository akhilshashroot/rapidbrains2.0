import { href } from "@/lib/paths";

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
              {"RapidBrains is a global tech talent platform with built-in Employer of Record. We help companies hire remote tech talent, from "}
              <a href={href("/hire-on-demand/")}>
                contract developers
              </a>
              {" and "}
              <a href={href("/dedicated-teams/")}>
                dedicated development teams
              </a>
              {" to "}
              <a href={href("/hire-permanently/")}>
                permanent hires
              </a>
              , and we handle contracts, payroll and compliance through our built-in EOR.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How is RapidBrains different from a recruitment agency or freelance platform?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              {"Agencies send CVs and freelance platforms leave vetting to you. We pre-screen every professional through a 5-step vetting process, match them to your brief with "}
              <a href={href("/lens-ai/")}>
                Lens AI
              </a>
              , have a recruiter check every match, and stay with you after the hire for payroll, compliance and replacements.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              Does your talent communicate well and work in my time zone?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Yes. Written and verbal communication is assessed during vetting, and we match on working hours, so your talent can work your hours, overlap with CET or US time zones, or follow a shifted schedule.
            </div>
          </div>
          {" "}
          <div className="faq-item">
            <div className="faq-question">
              How do you protect our code, data and IP?
              <span>
                +
              </span>
            </div>
            <div className="faq-answer">
              Every engagement includes an NDA and IP assignment to you, signed before day one. Contracts are GDPR-compliant, and access to your systems is granted at onboarding and removed at offboarding.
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
