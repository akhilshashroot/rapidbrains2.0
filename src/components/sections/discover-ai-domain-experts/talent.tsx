/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function TalentSection() {
  return (
    <section className="content-section talent-section hod-talent" id="talent">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-talent-head">
          {" "}
          <div>
            <h2>
              {"Available "}
              <span className="muted-word">
                right now.
              </span>
            </h2>
            <p>
              AI specialists with production work behind them, open to new engagements this week. Filter by availability, seniority, region and engagement type.
            </p>
          </div>
          {" "}
          <div className="hod-bigstat">
            <strong>
              500k+
            </strong>
            <span>
              Pre-vetted talents across 85+ countries
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hod-talent-bar">
          <div className="rb-tf" id="rbTf" role="group" aria-label="Filter available talent">
            {" "}
            <select data-k="avail" aria-label="Availability">
              <option value="">{"Availability"}</option>
              <option value="now">{"Available now"}</option>
              <option value="1w">{"Within 1 week"}</option>
              <option value="2w">{"Within 2 weeks"}</option>
              <option value="30d">{"Within 30 days"}</option>
            </select>
            {" "}
            <select data-k="level" aria-label="Seniority">
              <option value="">{"Seniority"}</option>
              <option value="Mid-level">{"Mid-level"}</option>
              <option value="Senior">{"Senior"}</option>
              <option value="Lead">{"Lead"}</option>
            </select>
            {" "}
            <select data-k="region" aria-label="Region and time zone">
              <option value="">{"Region & time zone"}</option>
              <option value="india">{"India (IST, CET overlap)"}</option>
              <option value="ce">{"Central Europe (CET)"}</option>
              <option value="ee">{"Eastern Europe (EET)"}</option>
              <option value="latam">{"Latin America (US overlap)"}</option>
              <option value="sea">{"Southeast Asia"}</option>
            </select>
            {" "}
            <select data-k="eng" aria-label="Engagement type">
              <option value="">{"Engagement type"}</option>
              <option value="contract">{"Contract (hourly)"}</option>
              <option value="team">{"Dedicated team"}</option>
              <option value="perm">{"Permanent hire"}</option>
              <option value="pt">{"Part-time"}</option>
            </select>
            {" "}
          </div>
          <div className="hod-chips" id="talentChips" style={{ display: "none" }}>
            <button className="on" data-f="all">
              All
            </button>
            <button data-f="Senior">
              Senior
            </button>
            <button data-f="Lead">
              Lead
            </button>
            <button data-f="Mid-level">
              Mid-level
            </button>
          </div>
          <div className="hod-slide-nav">
            <button type="button" id="tPrev" aria-label="Previous profiles">
              ←
            </button>
            <button type="button" id="tNext" aria-label="Next profiles">
              →
            </button>
          </div>
        </div>
        {" "}
        <div className="talent-grid hod-slider" id="talentGrid">
          <article className="talent-card dc-bcard" data-search="senior senior llm engineer gpt-4o rag langgraph fintech" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1737574994780-e31827afaed7?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Siddharth A.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior LLM Engineer
              </h3>
              <small>
                Bengaluru, India · 7 years · 5 LLM apps shipped
              </small>
              <div className="skill-tags">
                <span>
                  GPT-4o
                </span>
                <span>
                  RAG
                </span>
                <span>
                  LangGraph
                </span>
                <span>
                  Fintech
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $32–40
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="lead lead computer vision engineer pytorch yolo edge tpu manufacturing" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1749700332031-cf99864959ea?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Divya P.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead Computer Vision Engineer
              </h3>
              <small>
                Hyderabad, India · 10 years · 9 models in production
              </small>
              <div className="skill-tags">
                <span>
                  PyTorch
                </span>
                <span>
                  YOLO
                </span>
                <span>
                  Edge TPU
                </span>
                <span>
                  Manufacturing
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $36–45
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="mid-level ml engineer xgboost forecasting scikit-learn retail" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1730458001174-37727302f4a1?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Arun S.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                ML Engineer
              </h3>
              <small>
                Kochi, India · 4 years · 3 models shipped
              </small>
              <div className="skill-tags">
                <span>
                  XGBoost
                </span>
                <span>
                  Forecasting
                </span>
                <span>
                  scikit-learn
                </span>
                <span>
                  Retail
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $20–26
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="senior senior nlp engineer transformers german nlp spacy insurance" data-level="Senior">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1573497019707-1c04de26e58c?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Shreya L.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Senior NLP Engineer
              </h3>
              <small>
                Pune, India · 8 years · 6 models shipped
              </small>
              <div className="skill-tags">
                <span>
                  Transformers
                </span>
                <span>
                  German NLP
                </span>
                <span>
                  spaCy
                </span>
                <span>
                  Insurance
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $30–38
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="mid-level mlops engineer mlflow kubeflow sagemaker" data-level="Mid-level">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1770058428099-f2d64ab34006?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Krzysztof B.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                MLOps Engineer
              </h3>
              <small>
                Warsaw, Poland · 5 years · 12 pipelines live
              </small>
              <div className="skill-tags">
                <span>
                  MLflow
                </span>
                <span>
                  Kubeflow
                </span>
                <span>
                  SageMaker
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $24–30
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          {" "}
          <article className="talent-card dc-bcard" data-search="lead lead ai safety engineer evals rlhf eu ai act healthcare" data-level="Lead">
            <div className="dc-b-ph">
              <img src={"https://images.unsplash.com/photo-1756699269843-eb2ea51f1adf?auto=format&fit=crop&crop=faces&w=600&h=800&q=80"} alt="Sample candidate photo" loading="lazy" decoding="async" />
            </div>
            <div className="dc-b-bd">
              <div className="dc-b-top">
                <b>
                  Felipe R.
                </b>
                <span className="dc-b-dot">
                  Available
                </span>
              </div>
              <h3>
                Lead AI Safety Engineer
              </h3>
              <small>
                São Paulo, Brazil · 11 years · 4 red-team programmes
              </small>
              <div className="skill-tags">
                <span>
                  Evals
                </span>
                <span>
                  RLHF
                </span>
                <span>
                  EU AI Act
                </span>
                <span>
                  Healthcare
                </span>
              </div>
              <div className="dc-b-ft">
                <div>
                  <strong>
                    <mark className="ph">
                      $40–50
                    </mark>
                  </strong>
                  <small>
                    /hr
                  </small>
                </div>
                <a href="#callback">
                  View profile
                </a>
              </div>
            </div>
          </article>
          <div className="hod-slide-end">
            <span>
              500k+ profiles
            </span>
            <h3>
              Staff your AI roadmap.
            </h3>
            <p>
              Filter by use case, model type, domain and rate.
            </p>
            <a className="btn" href="#callback">
              Book a Call
            </a>
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
