import type { CSSProperties } from "react";

export default function PricingSection() {
  return (
    <section className="content-section" id="pricing">
      {" "}
      <div className="wrap">
        {" "}
        <div className="content-heading">
          <h2>
            Know Your Cost to Hire Developers.
            <br />
            <span className="muted-word">
              Transparent rates. Zero hidden fees.
            </span>
          </h2>
          <p>
            Compare local hire salary benchmarks with RapidBrains costs.
          </p>
        </div>
        {" "}
        <div className="price-box">
          {" "}
          <div>
            {" "}
            <p style={{ margin: "0", fontSize: "10px", color: "#888", lineHeight: "1.7" }}>
              Select your requirements to see an estimate in seconds.
            </p>
            {" "}
            <label>
              ROLE
            </label>
            <div className="choice-row" id="roleChoices">
              <button className="choice active" data-role="Frontend">
                Frontend
              </button>
              <button className="choice" data-role="Backend">
                Backend
              </button>
              <button className="choice" data-role="Full-Stack">
                Full-Stack
              </button>
              <button className="choice" data-role="AI / ML">
                AI / ML
              </button>
              <button className="choice" data-role="DevOps">
                DevOps
              </button>
              <button className="choice" data-role="QA">
                QA
              </button>
            </div>
            {" "}
            <label>
              SENIORITY
            </label>
            <div className="choice-row" id="levelChoices">
              <button className="choice">
                Mid
              </button>
              <button className="choice active">
                Senior
              </button>
              <button className="choice">
                Lead
              </button>
            </div>
            {" "}
            <label>
              ENGAGEMENT
            </label>
            <div className="choice-row" id="engChoices">
              <button className="choice active">
                Full-time
              </button>
              <button className="choice">
                Part-time
              </button>
            </div>
            {" "}
            <label>
              {"REQUIRED NUMBER "}
              <span id="teamLabel" style={{ float: "right" }}>
                5 engineers
              </span>
            </label>
            <input id="teamSize" type="range" min="1" max="25" defaultValue="5" aria-label="Team size" />
            {" "}
            <label>
              {"DURATION "}
              <span id="durationLabel" style={{ float: "right" }}>
                12 months
              </span>
            </label>
            <input id="duration" type="range" min="1" max="24" defaultValue="12" aria-label="Duration in months" />
            {" "}
            <label>
              MARKET BENCHMARK
            </label>
            <div className="choice-row" id="marketChoices">
              <button className="choice">
                Germany
              </button>
              <button className="choice active">
                United States
              </button>
              <button className="choice">
                United Kingdom
              </button>
              <button className="choice">
                Australia
              </button>
            </div>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <div className="price-result">
              <small>
                MONTHLY INVESTMENT
              </small>
              <strong id="monthlyCost">
                $23,100
              </strong>
              <small id="priceSummary">
                per month · 5 × Senior Frontend · Full-time · 12 months
              </small>
              {" "}
              <div style={{ marginTop: "18px" }}>
                <div className="compare-line">
                  <span>
                    RapidBrains
                  </span>
                  <b id="rbCost">
                    $23,100
                  </b>
                </div>
                <div className="compare-line">
                  <span>
                    Local hire benchmark
                  </span>
                  <b id="localCost">
                    $67,941
                  </b>
                </div>
                <div className="compare-line">
                  <span>
                    Upfront search fee
                  </span>
                  <b>
                    $0
                  </b>
                </div>
                <div className="compare-line">
                  <span>
                    Long-term lock-in
                  </span>
                  <b>
                    None
                  </b>
                </div>
              </div>
              {" "}
              <p style={{ fontSize: "9px", lineHeight: "1.6", color: "#999", marginTop: "16px" }}>
                Illustrative rates. Your proposal reflects role, location and engagement.
              </p>
              {" "}
            </div>
            {" "}
            <div className="rb-stat rb-stat--price" style={{ "--tint": "rgba(157,202,255,.38)" } as CSSProperties}>
              <div className="rb-stat-top">
                <span>
                  UP TO
                </span>
                <span className="rb-stat-index">
                  03
                </span>
              </div>
              <div className="rb-stat-number">
                70
                <small>
                  %
                </small>
              </div>
              <div className="rb-stat-label">
                Cost Savings
              </div>
              <div className="rb-stat-desc">
                Improve value across your hiring spend
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
