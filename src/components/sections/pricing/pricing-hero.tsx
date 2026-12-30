/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import type { CSSProperties } from "react";
import { asset, href } from "@/lib/paths";
import { dollars, lowestPrices, type PricingPage } from "@/lib/pricing";

const NUMBER: CSSProperties = { fontSize: "inherit", letterSpacing: "inherit", fontWeight: "inherit", margin: "0" };
const PREFIX: CSSProperties = { fontSize: "12px", fontWeight: "500", letterSpacing: "0", marginRight: "6px", whiteSpace: "nowrap" };

export default function PricingHeroSection({ page }: { page: PricingPage }) {
  const { header, plans } = page;
  const { hourly, eor } = lowestPrices(page);
  return (
    <section className="rb-hg rb-hg-none rbh-hero pr-hero" id="pricing-hero">
      <div className="rbh-glow" />
      <div className="rbh-wrap">
        <nav className="rbh-crumb" aria-label="Breadcrumb">
          <a href={href("/")}>Home</a>
          <span>/</span>
          <b>Pricing</b>
        </nav>
        <div className="pr-hero-grid">
          <div className="pr-hero-in">
            <h1 className="rbh-h1">
              {header.title}
              {header.title_muted && (
                <>
                  <br />
                  <span>{header.title_muted}</span>
                </>
              )}
            </h1>
            <p className="rbh-hero-copy">{header.intro}</p>
          </div>
          <figure className="pr-hero-img">
            <img src={asset("/assets/d434722d.jpg")} alt="Team meeting around a conference table" fetchPriority="high" decoding="async" />
          </figure>
        </div>
      </div>
      <div className="rbh-statband">
        <div className="hero-stats">
          <div className="hero-stats-row">
            <div className="hero-stat">
              <strong>
                <span style={NUMBER} data-usd="0">$0</span>
                <small />
              </strong>
              <span>{header.stat_setup}</span>
            </div>
            <div className="hero-stat">
              <strong>
                {plans.contract.price_before && <span style={PREFIX}>{plans.contract.price_before}</span>}
                <span style={NUMBER} data-cmin="">{dollars(hourly)}</span>
                <small>/hr</small>
              </strong>
              <span>{header.stat_contract}</span>
            </div>
            <div className="hero-stat">
              <strong>
                {plans.eor.price_before && <span style={PREFIX}>{plans.eor.price_before}</span>}
                <span style={NUMBER} data-usd={eor}>{dollars(eor)}</span>
                <small>/mo</small>
              </strong>
              <span>{header.stat_eor}</span>
            </div>
            <div className="hero-stat">
              <strong>
                1<small>{" invoice"}</small>
              </strong>
              <span>{header.stat_invoice}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
