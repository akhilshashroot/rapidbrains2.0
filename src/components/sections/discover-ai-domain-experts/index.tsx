export default function IndexSection() {
  return (
    <section className="content-section dc-index-sec" id="index">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"All AI specialisms, "}
              <span className="muted-word">
                by category.
              </span>
            </h2>
          </div>
          <p>
            28 AI specialisms across 5 categories, including domain experts for model evaluation and RLHF.
          </p>
        </div>
        {" "}
        <div className="dc-isearch">
          <div className="dc-search">
            <span aria-hidden="true">
              ⌕
            </span>
            <input id="dcIdxSearch" type="search" placeholder="Search all 28 specialisms…" autoComplete="off" aria-describedby="dcIdxCount" />
          </div>
          <span className="dc-isearch-count" id="dcIdxCount">
            Type to highlight a specialism
          </span>
        </div>
        {" "}
        <div className="dc-index" id="dcIndex">
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Generative AI">
              <h3>
                Generative AI
              </h3>
              <ul>
                <li data-name="llm application engineering">
                  <a href="#">
                    <span className="dc-nm">
                      LLM application engineering
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      7.9k
                    </mark>
                  </span>
                </li>
                <li data-name={"rag & vector search"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"RAG & vector search"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      4.6k
                    </mark>
                  </span>
                </li>
                <li data-name={"ai agents & tool use"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"AI agents & tool use"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.7k
                    </mark>
                  </span>
                </li>
                <li data-name={"prompt & evaluation engineering"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Prompt & evaluation engineering"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      3.3k
                    </mark>
                  </span>
                </li>
                <li data-name={"fine-tuning & lora"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Fine-tuning & LoRA"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.1k
                    </mark>
                  </span>
                </li>
                <li data-name="multimodal models">
                  <a href="#">
                    <span className="dc-nm">
                      Multimodal models
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.4k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat="Classic ML">
              <h3>
                Classic ML
              </h3>
              <ul>
                <li data-name="nlp">
                  <a href="#">
                    <span className="dc-nm">
                      NLP
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      5.2k
                    </mark>
                  </span>
                </li>
                <li data-name="recommendation systems">
                  <a href="#">
                    <span className="dc-nm">
                      Recommendation systems
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      3.4k
                    </mark>
                  </span>
                </li>
                <li data-name={"forecasting & time series"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Forecasting & time series"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      3.9k
                    </mark>
                  </span>
                </li>
                <li data-name={"fraud & anomaly detection"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Fraud & anomaly detection"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.8k
                    </mark>
                  </span>
                </li>
                <li data-name="pricing optimisation">
                  <a href="#">
                    <span className="dc-nm">
                      Pricing optimisation
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.3k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Vision & Audio"}>
              <h3>
                {"Vision & Audio"}
              </h3>
              <ul>
                <li data-name="computer vision">
                  <a href="#">
                    <span className="dc-nm">
                      Computer vision
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      5.8k
                    </mark>
                  </span>
                </li>
                <li data-name={"document ai & ocr"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Document AI & OCR"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.5k
                    </mark>
                  </span>
                </li>
                <li data-name="speech recognition">
                  <a href="#">
                    <span className="dc-nm">
                      Speech recognition
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.9k
                    </mark>
                  </span>
                </li>
                <li data-name="voice synthesis">
                  <a href="#">
                    <span className="dc-nm">
                      Voice synthesis
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.8k
                    </mark>
                  </span>
                </li>
                <li data-name="edge ai">
                  <a href="#">
                    <span className="dc-nm">
                      Edge AI
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.8k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Data & MLOps"}>
              <h3>
                {"Data & MLOps"}
              </h3>
              <ul>
                <li data-name="mlops">
                  <a href="#">
                    <span className="dc-nm">
                      MLOps
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      6.3k
                    </mark>
                  </span>
                </li>
                <li data-name="feature stores">
                  <a href="#">
                    <span className="dc-nm">
                      Feature stores
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.2k
                    </mark>
                  </span>
                </li>
                <li data-name="model serving">
                  <a href="#">
                    <span className="dc-nm">
                      Model serving
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      2.4k
                    </mark>
                  </span>
                </li>
                <li data-name="data pipelines for ml">
                  <a href="#">
                    <span className="dc-nm">
                      Data pipelines for ML
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      4.7k
                    </mark>
                  </span>
                </li>
                <li data-name={"gpu & inference optimisation"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"GPU & inference optimisation"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.1k
                    </mark>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="dc-index-stack">
            <div className="dc-index-col" data-cat={"Governance & Evaluation"}>
              <h3>
                {"Governance & Evaluation"}
              </h3>
              <ul>
                <li data-name={"ai safety & red-teaming"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"AI safety & red-teaming"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.6k
                    </mark>
                  </span>
                </li>
                <li data-name="eu ai act readiness">
                  <a href="#">
                    <span className="dc-nm">
                      EU AI Act readiness
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      0.9k
                    </mark>
                  </span>
                </li>
                <li data-name="model evaluation">
                  <a href="#">
                    <span className="dc-nm">
                      Model evaluation
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      3.1k
                    </mark>
                  </span>
                </li>
                <li data-name={"data labelling & rlhf"}>
                  <a href="#">
                    <span className="dc-nm">
                      {"Data labelling & RLHF"}
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      9.8k
                    </mark>
                  </span>
                </li>
                <li data-name="medical domain evaluators">
                  <a href="#">
                    <span className="dc-nm">
                      Medical domain evaluators
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.7k
                    </mark>
                  </span>
                </li>
                <li data-name="legal domain evaluators">
                  <a href="#">
                    <span className="dc-nm">
                      Legal domain evaluators
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.2k
                    </mark>
                  </span>
                </li>
                <li data-name="finance domain evaluators">
                  <a href="#">
                    <span className="dc-nm">
                      Finance domain evaluators
                    </span>
                    <span style={{ position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: "0" }}>
                      {" experts"}
                    </span>
                  </a>
                  <span className="dc-ct">
                    <mark className="ph">
                      1.5k
                    </mark>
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
