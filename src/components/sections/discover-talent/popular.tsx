export default function PopularSection() {
  return (
    <section className="content-section dc-popular" id="popular">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Most hired "}
              <span className="muted-word">
                talents.
              </span>
            </h2>
          </div>
          <p>
            A rotating selection of profiles that teams shortlist most. Open a profile to see project history, assessment scores and availability.
          </p>
        </div>
        {" "}
        <div className="hod-chips dc-chips" id="dcChips">
          <button className="on" data-c="all">
            All
          </button>
          <button data-c="Engineering">
            Engineering
          </button>
          <button data-c={"Data & AI"}>
            {"Data & AI"}
          </button>
          <button data-c={"Cloud & DevOps"}>
            {"Cloud & DevOps"}
          </button>
          <button data-c="Mobile">
            Mobile
          </button>
          <button data-c="QA">
            QA
          </button>
          <button data-c="Design">
            Design
          </button>
        </div>
        {" "}
        <div className="dc-grid" id="dcGrid">
          <a className="dc-card" href="#" data-cat="Engineering" data-name="senior backend engineer java spring kafka">
            <div className="dc-card-top">
              <span className="dc-mono">
                AK
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              Senior Backend Engineer
            </b>
            <small>
              8 yrs · Bengaluru, India
            </small>
            <div className="dc-card-foot">
              <span>
                Java · Spring · Kafka
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Engineering" data-name="lead frontend engineer react typescript next.js">
            <div className="dc-card-top">
              <span className="dc-mono">
                MW
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              Lead Frontend Engineer
            </b>
            <small>
              10 yrs · Kraków, Poland
            </small>
            <div className="dc-card-foot">
              <span>
                React · TypeScript · Next.js
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Data & AI"} data-name="senior data scientist python pytorch mlflow">
            <div className="dc-card-top">
              <span className="dc-mono">
                SP
              </span>
              <span className="dc-live">
                <i />
                In 1 week
              </span>
            </div>
            <b>
              Senior Data Scientist
            </b>
            <small>
              7 yrs · Hyderabad, India
            </small>
            <div className="dc-card-foot">
              <span>
                Python · PyTorch · MLflow
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Cloud & DevOps"} data-name="devops engineer kubernetes terraform azure">
            <div className="dc-card-top">
              <span className="dc-mono">
                LC
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              DevOps Engineer
            </b>
            <small>
              5 yrs · Pune, India
            </small>
            <div className="dc-card-foot">
              <span>
                Kubernetes · Terraform · Azure
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Mobile" data-name="senior ios engineer swift swiftui mobile">
            <div className="dc-card-top">
              <span className="dc-mono">
                JR
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              Senior iOS Engineer
            </b>
            <small>
              8 yrs · São Paulo, Brazil
            </small>
            <div className="dc-card-foot">
              <span>
                Swift · SwiftUI · Combine
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="QA" data-name="qa automation engineer playwright cypress k6 testing">
            <div className="dc-card-top">
              <span className="dc-mono">
                NB
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              QA Automation Engineer
            </b>
            <small>
              6 yrs · Kochi, India
            </small>
            <div className="dc-card-foot">
              <span>
                Playwright · Cypress · k6
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Design" data-name="senior product designer figma ux design systems">
            <div className="dc-card-top">
              <span className="dc-mono">
                TO
              </span>
              <span className="dc-live">
                <i />
                In 2 weeks
              </span>
            </div>
            <b>
              Senior Product Designer
            </b>
            <small>
              9 yrs · Lisbon, Portugal
            </small>
            <div className="dc-card-foot">
              <span>
                Figma · Design systems · UX
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Data & AI"} data-name="ai engineer llm rag langchain data">
            <div className="dc-card-top">
              <span className="dc-mono">
                RV
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              AI Engineer
            </b>
            <small>
              5 yrs · Chennai, India
            </small>
            <div className="dc-card-foot">
              <span>
                LLMs · RAG · LangChain
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Engineering" data-name="senior .net engineer c# azure sql backend">
            <div className="dc-card-top">
              <span className="dc-mono">
                DM
              </span>
              <span className="dc-live">
                <i />
                In 1 week
              </span>
            </div>
            <b>
              Senior .NET Engineer
            </b>
            <small>
              9 yrs · Bucharest, Romania
            </small>
            <div className="dc-card-foot">
              <span>
                C# · Azure · SQL Server
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Mobile" data-name="flutter engineer dart firebase mobile">
            <div className="dc-card-top">
              <span className="dc-mono">
                KS
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              Flutter Engineer
            </b>
            <small>
              4 yrs · Ahmedabad, India
            </small>
            <div className="dc-card-foot">
              <span>
                Flutter · Dart · Firebase
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Cloud & DevOps"} data-name="lead cloud architect aws terraform finops devops">
            <div className="dc-card-top">
              <span className="dc-mono">
                PG
              </span>
              <span className="dc-live">
                <i />
                In 2 weeks
              </span>
            </div>
            <b>
              Lead Cloud Architect
            </b>
            <small>
              13 yrs · Warsaw, Poland
            </small>
            <div className="dc-card-foot">
              <span>
                AWS · Terraform · FinOps
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Engineering" data-name="senior salesforce developer apex lwc">
            <div className="dc-card-top">
              <span className="dc-mono">
                AF
              </span>
              <span className="dc-live">
                <i />
                Available now
              </span>
            </div>
            <b>
              Senior Salesforce Developer
            </b>
            <small>
              8 yrs · Noida, India
            </small>
            <div className="dc-card-foot">
              <span>
                Apex · LWC · Sales Cloud
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
        </div>
        {" "}
        <p className="dc-empty" id="dcEmpty" hidden>
          {"No profile in this selection matches. Check the full index below, or "}
          <a href="#callback">
            tell us what you need
          </a>
          .
        </p>
        {" "}
      </div>
      {" "}
    </section>
  );
}
