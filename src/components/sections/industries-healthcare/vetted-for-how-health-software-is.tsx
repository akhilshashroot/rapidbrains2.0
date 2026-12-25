export default function VettedForHowHealthSoftwareIsSection() {
  return (
    <section className="content-section ts-caps">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Vetted for how "}
              <span className="muted-word">
                health software is built.
              </span>
            </h2>
          </div>
          <p>
            Beyond the language test: engineers are screened on the problems healthtech teams actually face.
          </p>
        </div>
        {" "}
        <div className="ts-cap-grid">
          {" "}
          <div className="ts-cap">
            <i>
              IO
            </i>
            <div>
              <b>
                Interoperability
              </b>
              <p>
                HL7 v2 messages, FHIR R4 APIs and EHR integrations that stay reliable.
              </p>
              <small>
                FHIR R4 · HL7 v2 · SMART on FHIR · Mirth
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              PH
            </i>
            <div>
              <b>
                Privacy by design
              </b>
              <p>
                PHI handling, consent, encryption and audit logs.
              </p>
              <small>
                HIPAA · GDPR · audit trails
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              TH
            </i>
            <div>
              <b>
                {"Patient & telehealth apps"}
              </b>
              <p>
                Accessible apps for booking, video visits and remote monitoring.
              </p>
              <small>
                React Native · WebRTC · HealthKit
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              CD
            </i>
            <div>
              <b>
                Clinical data
              </b>
              <p>
                De-identified data platforms for analytics and research.
              </p>
              <small>
                OMOP · Spark · dbt
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              QV
            </i>
            <div>
              <b>
                {"Quality & validation"}
              </b>
              <p>
                Traceable requirements, tests and evidence for regulated releases.
              </p>
              <small>
                IEC 62304 · ISO 13485 · GxP
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              AI
            </i>
            <div>
              <b>
                AI with clinical guardrails
              </b>
              <p>
                AI features with evaluation, human review and bias checks.
              </p>
              <small>
                LLMs · evaluation · model monitoring
              </small>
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
