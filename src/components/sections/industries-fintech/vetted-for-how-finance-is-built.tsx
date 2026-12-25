export default function VettedForHowFinanceIsBuiltSection() {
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
                finance is built.
              </span>
            </h2>
          </div>
          <p>
            Beyond the language test: engineers are screened on the problems fintech teams actually face.
          </p>
        </div>
        {" "}
        <div className="ts-cap-grid">
          {" "}
          <div className="ts-cap">
            <i>
              PY
            </i>
            <div>
              <b>
                {"Payments & ledgers"}
              </b>
              <p>
                Card and account-to-account flows, double-entry ledgers and reconciliation.
              </p>
              <small>
                ISO 20022 · ISO 8583 · Stripe · Adyen
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              OB
            </i>
            <div>
              <b>
                {"Open banking & APIs"}
              </b>
              <p>
                Consent, account aggregation and partner APIs under PSD2.
              </p>
              <small>
                PSD2 · Open Banking · Plaid · OAuth
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              RK
            </i>
            <div>
              <b>
                {"Fraud & risk"}
              </b>
              <p>
                Real-time scoring, rules engines and transaction monitoring.
              </p>
              <small>
                Python · feature stores · streaming
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              KY
            </i>
            <div>
              <b>
                {"KYC & AML"}
              </b>
              <p>
                Identity checks, sanctions screening and auditable case management.
              </p>
              <small>
                Onfido · ComplyAdvantage · audit trails
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              SC
            </i>
            <div>
              <b>
                Security by design
              </b>
              <p>
                Tokenisation, encryption and least-privilege access to card data.
              </p>
              <small>
                PCI DSS v4 · HSM · Vault
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              RS
            </i>
            <div>
              <b>
                Resilience
              </b>
              <p>
                High-availability systems, incident response and third-party risk controls.
              </p>
              <small>
                DORA · SLOs · chaos testing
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
