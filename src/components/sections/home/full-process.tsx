import type { CSSProperties } from "react";

export default function FullProcessSection() {
  return (
    <section id="full-process" data-screen-label="Process" className="lc-section">
      {" "}
      <template />
      {" "}
      <div className="wrap">
        {" "}
        <div className="lc-heading">
          {" "}
          <div className="lc-h" role="heading" aria-level={2}>
            From Hiring to Offboarding,
            <span>
              We Handle Everything.
            </span>
          </div>
          {" "}
          <p>
            Good hiring should not feel like guesswork. Our process combines human expertise with Lens Ai assisted matching, so every step is structured, transparent and focused on fit.
          </p>
          {" "}
        </div>
        {" "}
        <div className="lc-configurator">
          {" "}
          <div className="lc-left">
            {" "}
            <p className="lc-lead" id="intro">
              Choose a lifecycle stage, then select a process to see what we handle and who owns it.
            </p>
            {" "}
            <div className="lc-group">
              {" "}
              <div className="lc-group-head">
                <span className="lc-group-label">
                  Lifecycle stage
                </span>
              </div>
              {" "}
              <div className="lc-service-tabs">
                {" "}
                <button className="lc-service-tab active" data-service="0">
                  Discover
                </button>
                {" "}
                <button className="lc-service-tab" data-service="1">
                  Deploy
                </button>
                {" "}
                <button className="lc-service-tab" data-service="2">
                  Manage
                </button>
                {" "}
                <button className="lc-service-tab" data-service="3">
                  Transition
                </button>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="lc-group">
              {" "}
              <div className="lc-group-head">
                <span className="lc-group-label" id="stageLabel">
                  DISCOVER PROCESSES
                </span>
              </div>
              {" "}
              <div className="lc-choices" id="stageChoices">
                {" "}
                <button className="lc-choice active" data-index="0">
                  Requirement Alignment
                </button>
                {" "}
                <button className="lc-choice" data-index="1">
                  {"Technical & Competency Assessment"}
                </button>
                {" "}
                <button className="lc-choice" data-index="2">
                  {"Interview & Selection"}
                </button>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="lc-group">
              {" "}
              <div className="lc-group-head">
                <span className="lc-group-label">
                  Delivery model
                </span>
              </div>
              {" "}
              <div className="lc-choices">
                {" "}
                <button className="lc-choice active" data-model="managed">
                  RapidBrains managed
                </button>
                {" "}
                <button className="lc-choice" data-model="assisted">
                  Client-assisted
                </button>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="rb-stat rb-stat--price lc-stat" style={{ "--tint": "rgba(255,190,220,.4)" } as CSSProperties}>
              <div className="rb-stat-top">
                <span>
                  UP TO
                </span>
                <span className="rb-stat-index">
                  01
                </span>
              </div>
              <div className="rb-stat-number">
                80
                <small>
                  %
                </small>
              </div>
              <div className="rb-stat-label">
                Time Saving
              </div>
              <div className="rb-stat-desc">
                Reduce time spent sourcing and screening
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <div className="lc-right">
            {" "}
            <div className="lc-result-card">
              {" "}
              <div className="lc-result-kicker" id="resultKicker">
                TALENT QUALITY · STAGE 01
              </div>
              {" "}
              <div className="lc-result-title" id="resultTitle">
                Requirement Alignment
              </div>
              {" "}
              <p className="lc-result-sub" id="resultSub">
                Vetted talent matched to your requirements.
              </p>
              {" "}
              <div className="lc-rows" id="resultRows">
                {" "}
                <div className="lc-row">
                  <span>
                    What we review
                  </span>
                  <strong>
                    Role, seniority and stack
                  </strong>
                </div>
                {" "}
                <div className="lc-row">
                  <span>
                    How it works
                  </span>
                  <strong>
                    LENS-assisted discovery
                  </strong>
                </div>
                {" "}
                <div className="lc-row">
                  <span>
                    Outcome
                  </span>
                  <strong>
                    Structured hiring brief
                  </strong>
                </div>
                {" "}
                <div className="lc-row">
                  <span>
                    Ownership
                  </span>
                  <strong>
                    RapidBrains talent team
                  </strong>
                </div>
                {" "}
              </div>
              {" "}
              <div className="lc-result-bottom">
                {" "}
                <button className="lc-cta" id="lcCta">
                  <span id="lcCtaText">
                    See Vetting Process
                  </span>
                </button>
                {" "}
              </div>
              {" "}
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
