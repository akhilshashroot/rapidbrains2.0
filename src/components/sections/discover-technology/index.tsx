import { href } from "@/lib/paths";

export default function IndexSection() {
  return (
    <section className="content-section dc-index-sec" id="index">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"All technologies, "}
              <span className="muted-word">
                by category.
              </span>
            </h2>
          </div>
          <p>
            42 technologies across 7 categories. Don’t see yours? We cover 500+ skills; ask and we’ll match you.
          </p>
        </div>
        {" "}
        <div className="dc-isearch">
          <div className="dc-search">
            <span aria-hidden="true">
              ⌕
            </span>
            <input id="dcIdxSearch" type="search" placeholder="Search all 42 technologies…" autoComplete="off" aria-describedby="dcIdxCount" />
          </div>
          <span className="dc-isearch-count" id="dcIdxCount">
            Type to highlight a technology
          </span>
        </div>
        {" "}
        <div className="dc-index" id="dcIndex">
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Frontend">
              <h3>
                Frontend
              </h3>
              <ul>
                <li data-name="react">
                  <a href={href("/hire/react-developers/")}>
                    <span className="dc-nm">
                      React.js
                    </span>
                  </a>
                  <span className="dc-ct">
                    41.2k
                  </span>
                </li>
                <li data-name="angular">
                  <a href="#">
                    <span className="dc-nm">
                      Angular
                    </span>
                  </a>
                  <span className="dc-ct">
                    18.6k
                  </span>
                </li>
                <li data-name="vue.js">
                  <a href="#">
                    <span className="dc-nm">
                      Vue.js
                    </span>
                  </a>
                  <span className="dc-ct">
                    9.8k
                  </span>
                </li>
                <li data-name="next.js">
                  <a href="#">
                    <span className="dc-nm">
                      Next.js
                    </span>
                  </a>
                  <span className="dc-ct">
                    12.4k
                  </span>
                </li>
                <li data-name="typescript">
                  <a href="#">
                    <span className="dc-nm">
                      TypeScript
                    </span>
                  </a>
                  <span className="dc-ct">
                    36.8k
                  </span>
                </li>
                <li data-name="javascript">
                  <a href="#">
                    <span className="dc-nm">
                      JavaScript
                    </span>
                  </a>
                  <span className="dc-ct">
                    58.9k
                  </span>
                </li>
              </ul>
            </div>
            <div className="dc-index-col" data-cat="Mobile">
              <h3>
                Mobile
              </h3>
              <ul>
                <li data-name="react native">
                  <a href="#">
                    <span className="dc-nm">
                      React Native
                    </span>
                  </a>
                  <span className="dc-ct">
                    14.8k
                  </span>
                </li>
                <li data-name="flutter">
                  <a href="#">
                    <span className="dc-nm">
                      Flutter
                    </span>
                  </a>
                  <span className="dc-ct">
                    13.2k
                  </span>
                </li>
                <li data-name="swift / ios">
                  <a href="#">
                    <span className="dc-nm">
                      Swift / iOS
                    </span>
                  </a>
                  <span className="dc-ct">
                    9.4k
                  </span>
                </li>
                <li data-name="kotlin / android">
                  <a href="#">
                    <span className="dc-nm">
                      Kotlin / Android
                    </span>
                  </a>
                  <span className="dc-ct">
                    11.7k
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Backend">
              <h3>
                Backend
              </h3>
              <ul>
                <li data-name="node.js">
                  <a href="#">
                    <span className="dc-nm">
                      Node.js
                    </span>
                  </a>
                  <span className="dc-ct">
                    38.4k
                  </span>
                </li>
                <li data-name="python">
                  <a href="#">
                    <span className="dc-nm">
                      Python
                    </span>
                  </a>
                  <span className="dc-ct">
                    52.3k
                  </span>
                </li>
                <li data-name="java">
                  <a href="#">
                    <span className="dc-nm">
                      Java
                    </span>
                  </a>
                  <span className="dc-ct">
                    47.1k
                  </span>
                </li>
                <li data-name=".net">
                  <a href="#">
                    <span className="dc-nm">
                      .NET
                    </span>
                  </a>
                  <span className="dc-ct">
                    29.5k
                  </span>
                </li>
                <li data-name="go">
                  <a href="#">
                    <span className="dc-nm">
                      Go
                    </span>
                  </a>
                  <span className="dc-ct">
                    8.7k
                  </span>
                </li>
                <li data-name="php">
                  <a href="#">
                    <span className="dc-nm">
                      PHP
                    </span>
                  </a>
                  <span className="dc-ct">
                    26.4k
                  </span>
                </li>
                <li data-name="ruby on rails">
                  <a href="#">
                    <span className="dc-nm">
                      Ruby on Rails
                    </span>
                  </a>
                  <span className="dc-ct">
                    6.1k
                  </span>
                </li>
                <li data-name="django">
                  <a href="#">
                    <span className="dc-nm">
                      Django
                    </span>
                  </a>
                  <span className="dc-ct">
                    11.9k
                  </span>
                </li>
                <li data-name="spring boot">
                  <a href="#">
                    <span className="dc-nm">
                      Spring Boot
                    </span>
                  </a>
                  <span className="dc-ct">
                    17.3k
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"AI & Data"}>
              <h3>
                {"AI & Data"}
              </h3>
              <ul>
                <li data-name={"llms & genai"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"LLMs & GenAI"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    7.9k
                  </span>
                </li>
                <li data-name="langchain">
                  <a href="#">
                    <span className="dc-nm">
                      LangChain
                    </span>
                  </a>
                  <span className="dc-ct">
                    3.1k
                  </span>
                </li>
                <li data-name="pytorch">
                  <a href="#">
                    <span className="dc-nm">
                      PyTorch
                    </span>
                  </a>
                  <span className="dc-ct">
                    6.4k
                  </span>
                </li>
                <li data-name="tensorflow">
                  <a href="#">
                    <span className="dc-nm">
                      TensorFlow
                    </span>
                  </a>
                  <span className="dc-ct">
                    5.8k
                  </span>
                </li>
                <li data-name="databricks">
                  <a href="#">
                    <span className="dc-nm">
                      Databricks
                    </span>
                  </a>
                  <span className="dc-ct">
                    3.6k
                  </span>
                </li>
                <li data-name="snowflake">
                  <a href="#">
                    <span className="dc-nm">
                      Snowflake
                    </span>
                  </a>
                  <span className="dc-ct">
                    4.2k
                  </span>
                </li>
                <li data-name="apache spark">
                  <a href="#">
                    <span className="dc-nm">
                      Apache Spark
                    </span>
                  </a>
                  <span className="dc-ct">
                    5.3k
                  </span>
                </li>
                <li data-name="power bi">
                  <a href="#">
                    <span className="dc-nm">
                      Power BI
                    </span>
                  </a>
                  <span className="dc-ct">
                    8.9k
                  </span>
                </li>
              </ul>
            </div>
            <div className="dc-index-col" data-cat={"QA & Testing"}>
              <h3>
                {"QA & Testing"}
              </h3>
              <ul>
                <li data-name="selenium">
                  <a href="#">
                    <span className="dc-nm">
                      Selenium
                    </span>
                  </a>
                  <span className="dc-ct">
                    12.6k
                  </span>
                </li>
                <li data-name="cypress">
                  <a href="#">
                    <span className="dc-nm">
                      Cypress
                    </span>
                  </a>
                  <span className="dc-ct">
                    5.4k
                  </span>
                </li>
                <li data-name="playwright">
                  <a href="#">
                    <span className="dc-nm">
                      Playwright
                    </span>
                  </a>
                  <span className="dc-ct">
                    3.9k
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Cloud & DevOps"}>
              <h3>
                {"Cloud & DevOps"}
              </h3>
              <ul>
                <li data-name="aws">
                  <a href="#">
                    <span className="dc-nm">
                      AWS
                    </span>
                  </a>
                  <span className="dc-ct">
                    27.6k
                  </span>
                </li>
                <li data-name="azure">
                  <a href="#">
                    <span className="dc-nm">
                      Azure
                    </span>
                  </a>
                  <span className="dc-ct">
                    19.8k
                  </span>
                </li>
                <li data-name="google cloud">
                  <a href="#">
                    <span className="dc-nm">
                      Google Cloud
                    </span>
                  </a>
                  <span className="dc-ct">
                    9.1k
                  </span>
                </li>
                <li data-name="kubernetes">
                  <a href="#">
                    <span className="dc-nm">
                      Kubernetes
                    </span>
                  </a>
                  <span className="dc-ct">
                    11.4k
                  </span>
                </li>
                <li data-name="terraform">
                  <a href="#">
                    <span className="dc-nm">
                      Terraform
                    </span>
                  </a>
                  <span className="dc-ct">
                    7.2k
                  </span>
                </li>
                <li data-name="docker">
                  <a href="#">
                    <span className="dc-nm">
                      Docker
                    </span>
                  </a>
                  <span className="dc-ct">
                    21.3k
                  </span>
                </li>
              </ul>
            </div>
            <div className="dc-index-col" data-cat="Platforms">
              <h3>
                Platforms
              </h3>
              <ul>
                <li data-name="salesforce">
                  <a href="#">
                    <span className="dc-nm">
                      Salesforce
                    </span>
                  </a>
                  <span className="dc-ct">
                    10.8k
                  </span>
                </li>
                <li data-name="sap">
                  <a href="#">
                    <span className="dc-nm">
                      SAP
                    </span>
                  </a>
                  <span className="dc-ct">
                    8.3k
                  </span>
                </li>
                <li data-name="shopify">
                  <a href="#">
                    <span className="dc-nm">
                      Shopify
                    </span>
                  </a>
                  <span className="dc-ct">
                    6.9k
                  </span>
                </li>
                <li data-name="wordpress">
                  <a href="#">
                    <span className="dc-nm">
                      WordPress
                    </span>
                  </a>
                  <span className="dc-ct">
                    16.4k
                  </span>
                </li>
                <li data-name="unity">
                  <a href="#">
                    <span className="dc-nm">
                      Unity
                    </span>
                  </a>
                  <span className="dc-ct">
                    4.7k
                  </span>
                </li>
                <li data-name="servicenow">
                  <a href="#">
                    <span className="dc-nm">
                      ServiceNow
                    </span>
                  </a>
                  <span className="dc-ct">
                    3.8k
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
