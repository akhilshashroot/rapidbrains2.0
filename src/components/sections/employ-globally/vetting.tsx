/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function VettingSection() {
  return (
    <section className="content-section hod-vet" id="vetting">
      {" "}
      <div className="wrap hod-vet-grid">
        {" "}
        <div className="hod-vet-photo">
          {" "}
          <img src={"https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=1000&q=80"} alt="Two colleagues reviewing and signing an employment contract" loading="lazy" decoding="async" />
          {" "}
          <div className="hod-vet-badge">
            <b>
              5
            </b>
            <span>
              compliance checks
              <br />
              before day one
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <div>
          {" "}
          <span className="eyebrow-small">
            HOW WE KEEP YOU COMPLIANT
          </span>
          {" "}
          <h2>
            {"Local rules, handled "}
            <span className="muted-word">
              before they become risk.
            </span>
          </h2>
          {" "}
          <ol className="hod-vet-list" id="vetList">
            {" "}
            <li className="on">
              <b>
                Country review
              </b>
              <p>
                We confirm local employment law, mandatory benefits and any sector rules before we quote.
              </p>
            </li>
            {" "}
            <li>
              <b>
                Compliant contract
              </b>
              <p>
                Local-language contract with notice, probation, IP assignment and confidentiality.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Right to work & onboarding"}
              </b>
              <p>
                Identity, right-to-work and payroll registration completed before the start date.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Payroll & tax filings"}
              </b>
              <p>
                Monthly payroll, withholding and statutory filings on time, every month.
              </p>
            </li>
            {" "}
            <li>
              <b>
                {"Changes & offboarding"}
              </b>
              <p>
                Raises, leave and terminations handled under local law, with documentation.
              </p>
            </li>
            {" "}
          </ol>
          {" "}
          <a className="hod-link" href="#">
            See how the employment lifecycle works
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
