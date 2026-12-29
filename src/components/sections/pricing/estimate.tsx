import { dollars, lowestPrices, type PricingPage } from "@/lib/pricing";
import SectionHeading from "./section-heading";

/** The calculator. Its script, public/js/a47dc9c3.js, starts with the level and hours marked "on" here. */
export default function EstimateSection({ page }: { page: PricingPage }) {
  const { estimate, plans, prices } = page;
  const level = estimate.levels[1];
  return (
    <section className="rbh-sec" id="estimate">
      <div className="rbh-wrap">
        <SectionHeading {...estimate} />
        <div className="pr-est rbh-rv">
          <div className="pr-est-in">
            <label>
              Talent based in
            </label>
            <select className="pr-reg-sel" id="eReg" aria-label="Talent region" defaultValue="all">
              <option value="all">All regions</option>
              {prices.regions.map(({ code, name }) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
            <label>
              Service
            </label>
            <div className="pr-seg" id="eSvc">
              <button type="button" className="on" data-v="contract">
                Contract
              </button>
              <button type="button" data-v="teams">
                Dedicated team
              </button>
              <button type="button" data-v="permanent">
                Permanent
              </button>
              <button type="button" data-v="eor">
                EOR
              </button>
            </div>
            <div className="pr-f" data-for="contract teams">
              <label>
                Seniority
              </label>
              <div className="pr-seg" id="eLvl">
                {estimate.levels.map(({ name }, i) => (
                  <button key={i} type="button" data-v={i} className={i === 1 ? "on" : undefined}>
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="pr-f" data-for="teams eor">
              <label>
                {"People "}
                <b id="eNv">
                  5
                </b>
              </label>
              <input type="range" id="eN" min="1" max="20" defaultValue="5" aria-label="eN" />
            </div>
            <div className="pr-f" data-for="contract">
              <label>
                Hours
              </label>
              <div className="pr-seg" id="eHrs">
                <button type="button" className="on" data-v="160">
                  Full-time
                </button>
                <button type="button" data-v="80">
                  Part-time
                </button>
              </div>
            </div>
            <div className="pr-f" data-for="permanent">
              <label>
                {"Annual gross salary "}
                <b id="eSv">
                  $60,000
                </b>
              </label>
              <input type="range" id="eS" min="20000" max="200000" step="5000" defaultValue="60000" aria-label="eS" />
            </div>
          </div>
          <div className="pr-est-out">
            <small id="eLab">
              Estimated monthly cost
            </small>
            <strong id="eOut">
              <span style={{ fontSize: "12px", fontWeight: "500", letterSpacing: "0", marginRight: "6px", whiteSpace: "nowrap" }}>
                {plans.contract.price_before}
              </span>
              {dollars(lowestPrices(page).hourly * level.factor * 160)}
            </strong>
            <p id="eSub">
              {`1 ${level.name.toLowerCase()} professional, full-time, all-inclusive`}
            </p>
            <ul id="eInc">
              {estimate.included.contract.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <a className="rbh-btn" href="#callback">
              {estimate.button}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
