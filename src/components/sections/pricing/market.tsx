import { Fragment, type CSSProperties } from "react";
import { priceTokens, type PricingPage } from "@/lib/pricing";
import RichText from "./rich-text";
import SectionHeading from "./section-heading";

export default function MarketSection({ page }: { page: PricingPage }) {
  const { market } = page;
  const tokens = priceTokens(page);
  return (
    <section className="rbh-sec" id="market">
      <div className="rbh-wrap">
        <SectionHeading {...market} />
        <div className="cmp-scroll rbh-rv">
          <div
            className="cmp-grid"
            role="group"
            aria-label="Market prices compared with RapidBrains"
            style={{ "--rows": market.rows.length + 1 } as CSSProperties}
          >
            <div className="cmp-base-panel" aria-hidden="true" />
            <div className="cmp-rb-panel" aria-hidden="true" />
            <div className="cmp-head cmp-corner" />
            <div className="cmp-head">
              <span className="cmp-name">{market.market_name}</span>
            </div>
            <div className="cmp-head cmp-rb">
              <span className="cmp-name">{market.rapidbrains_name}</span>
            </div>
            {market.rows.map((row, i) => (
              <Fragment key={i}>
                <div className="cmp-label">{row.label}</div>
                <div className="cmp-cell">
                  <span><RichText text={row.market} tokens={tokens} /></span>
                </div>
                <div className="cmp-cell cmp-rb">
                  <span><RichText text={row.rapidbrains} tokens={tokens} /></span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
