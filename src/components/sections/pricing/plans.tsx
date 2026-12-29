import { href } from "@/lib/paths";
import { dollars, lowestPrices, PLAN_KEYS, type PlanKey, type PricingPage } from "@/lib/pricing";
import SectionHeading from "./section-heading";

const LINKS: Record<PlanKey, string> = {
  contract: "/hire-on-demand/",
  teams: "/dedicated-teams/",
  permanent: "/hire-permanently/",
  eor: "/employ-globally/",
};

export default function PlansSection({ page }: { page: PricingPage }) {
  const { plans, prices } = page;
  const lowest = lowestPrices(page);
  const price: Record<PlanKey, string> = {
    contract: dollars(lowest.hourly),
    teams: dollars(lowest.monthly),
    permanent: `${lowest.fee}%`,
    eor: dollars(lowest.eor),
  };
  return (
    <section className="rbh-sec" id="plans">
      <div className="rbh-wrap">
        <SectionHeading {...plans} />
        <div className="pr-region rbh-rv">
          <span>{plans.region_label}</span>
          <div className="pr-rg" id="prRegion">
            <button type="button" data-r="all" className="on">
              All regions
            </button>
            {prices.regions.map(({ code, name }) => (
              <button key={code} type="button" data-r={code}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="pr-cards">
          {PLAN_KEYS.map((key) => {
            const plan = plans[key];
            return (
              <article key={key} className={`pr-card ${plan.badge ? "pr-card--pop " : ""}rbh-rv`} data-k={key}>
                {plan.badge && <span className="pr-pop">{plan.badge}</span>}
                <h3>{plan.name}</h3>
                <p className="pr-d">{plan.description}</p>
                <div className="pr-price">
                  <small>{plan.price_before}</small>
                  <strong>{price[key]}</strong>
                  <span>{plan.price_after}</span>
                </div>
                {plan.note && <p className="pr-note">{plan.note}</p>}
                <ul>
                  {plan.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <a className={plan.badge ? "rbh-btn" : "rbh-btn rbh-btn--ghost"} href={href(LINKS[key])}>
                  {plan.button}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
