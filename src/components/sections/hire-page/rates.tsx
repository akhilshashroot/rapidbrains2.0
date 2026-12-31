import { Fragment } from "react";
import { initialEstimate } from "@/lib/hire/calc";
import { estimatorShown, tierFilled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { CallToAction, SectionHead } from "./fields";

const LEVEL_BUTTONS = ["Junior", "Mid", "Senior"];

export default function RatesSection({ rates, tech }: { rates: HireContent["rates"]; tech: string }) {
  const est = initialEstimate(rates, tech);
  const tiers = rates.tiers.filter(tierFilled);
  // The estimator compares with a local hire, so without a market there is nothing to work out.
  const calc = estimatorShown(rates);
  return (
    <section className="rbh-sec rbh-sec--soft" id="rates">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <SectionHead heading={rates} />
        {" "}
        {tiers.length ? (
          <>
            {/* public/js/hire-react-rates.js fills in the location and the rates for it (strong[data-lv]) */}
            <p className="rbh-locnote" id="rbLocNote">
              {"Rates for talent based in "}
              <b id="rbLocName">
                Eastern Europe
              </b>
              . Change the location or currency in the bar at the bottom of the screen.
            </p>
            <div className="rbh-ladder rbh-ladder3">
            {tiers.map((tier, i) => (
              <Fragment key={i}>
                <article className={tier.flag ? "rbh-step rbh-step--pop rbh-rv" : "rbh-step rbh-rv"}>
                  {tier.flag ? (
                    <span className="rbh-step-flag">
                      {tier.flag}
                    </span>
                  ) : null}
                  {tier.label ? (
                    <span className="rbh-step-tag">
                      {tier.label}
                    </span>
                  ) : null}
                  {tier.rate ? (
                    <strong data-lv={i}>
                      {tier.rate}
                      <small>
                        {" /hr"}
                      </small>
                    </strong>
                  ) : null}
                  {tier.monthly ? (
                    <em>
                      {tier.monthly}
                    </em>
                  ) : null}
                  {tier.text ? (
                    <p>
                      {tier.text}
                    </p>
                  ) : null}
                  {tier.bullets.length ? (
                    <ul>
                      {tier.bullets.map((b, j) => (
                        <li key={j}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
                {" "}
              </Fragment>
            ))}
            </div>
          </>
        ) : null}
        {" "}
        {calc ? (
          <div className="rbh-calc rbh-rv">
            {" "}
            <div className="rbh-calc-in">
              {" "}
              {rates.calc_title ? (
                <h3>
                  {rates.calc_title}
                </h3>
              ) : null}
              {" "}
              {rates.calc_text ? (
                <p>
                  {rates.calc_text}
                </p>
              ) : null}
              {" "}
              <div className="rbh-field">
                <label>
                  SENIORITY
                </label>
                <div className="rbh-seg" id="segLevel">
                  {LEVEL_BUTTONS.map((label, i) => (
                    <button key={label} type="button" {...(i === 2 ? { className: "on" } : {})}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              {" "}
              <div className="rbh-field">
                <label>
                  ENGAGEMENT
                </label>
                <div className="rbh-seg" id="segEng">
                  <button type="button" className="on">
                    Full-time
                  </button>
                  <button type="button">
                    Part-time
                  </button>
                </div>
              </div>
              {" "}
              <div className="rbh-field">
                <label>
                  {"TEAM SIZE "}
                  <b id="teamLabel">
                    2 developers
                  </b>
                </label>
                <input id="teamSize" type="range" min="1" max="15" defaultValue="2" aria-label="Team size" />
              </div>
              {" "}
              <div className="rbh-field">
                <label>
                  {"DURATION "}
                  <b id="durationLabel">
                    6 months
                  </b>
                </label>
                <input id="duration" type="range" min="1" max="24" defaultValue="6" aria-label="Duration in months" />
              </div>
              {" "}
              <div className="rbh-field" style={{ margin: "0" }}>
                <label>
                  COMPARE WITH A LOCAL HIRE IN
                </label>
                <div className="rbh-seg" id="segMarket">
                  {rates.markets.map((m, i) => (
                    <button key={i} type="button" {...(i === 0 ? { className: "on" } : {})}>
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
              {" "}
            </div>
            {" "}
            <div className="rbh-calc-out">
              {" "}
              <small className="rbh-tlabel">
                ESTIMATED MONTHLY COST
              </small>
              {" "}
              <div className="rbh-total" id="monthlyCost">
                {est.monthly}
              </div>
              {" "}
              <div className="rbh-sum" id="priceSummary">
                {est.summary}
              </div>
              {" "}
              <div className="rbh-bars">
                {" "}
                <div className="rbh-bar rbh-bar--rb">
                  <label>
                    <span>
                      With RapidBrains
                    </span>
                    <b id="rbCost">
                      {est.monthly}
                    </b>
                  </label>
                  <div>
                    <i id="rbBar" style={{ width: est.rbBar }} />
                  </div>
                </div>
                {" "}
                <div className="rbh-bar rbh-bar--loc">
                  <label>
                    <span id="locLabel">
                      {est.localLabel}
                    </span>
                    <b id="localCost">
                      {est.local}
                    </b>
                  </label>
                  <div>
                    <i id="locBar" style={{ width: est.localBar }} />
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              <div className="rbh-save">
                <span>
                  {"You save "}
                  <b id="savePct">
                    {est.savingPct}
                  </b>
                  {" over "}
                  <span id="durTxt">
                    6 months
                  </span>
                </span>
                <b id="saveCost">
                  {est.saving}
                </b>
              </div>
              {" "}
              {rates.included.length ? (
                <ul className="rbh-incl">
                  {rates.included.map((item, i) => (
                    <li key={i}>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {" "}
              {rates.fine_print ? (
                <p className="rbh-fine">
                  {rates.fine_print}
                </p>
              ) : null}
              {" "}
              <CallToAction label={rates.cta_label} />
              {" "}
            </div>
            {" "}
          </div>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
