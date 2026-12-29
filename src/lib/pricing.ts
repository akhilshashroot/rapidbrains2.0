import "server-only";
import savedCopy from "@/content/pricing.json";
import { crmContent } from "@/lib/crm-content";

/** The sections of the pricing page, as edited in the CRM (RapidBrains, Pricing). */
export type PricingPage = typeof savedCopy;
export type PlanKey = "contract" | "teams" | "permanent" | "eor";
export type RichTokens = Record<string, { text: string; attributes: Record<string, string | number> }>;

export const PLAN_KEYS: PlanKey[] = ["contract", "teams", "permanent", "eor"];

const content = crmContent<PricingPage>({
  name: "Pricing page",
  path: "/public/rapidbrains/pages/pricing",
  savedCopy,
  merge: (sections) => ({ ...savedCopy, ...(sections as Partial<PricingPage>) }),
});
export const loadPricingPage = content.load;
export const getPricingPage = content.get;

export const dollars = (amount: number) => `$${Math.round(amount).toLocaleString("en-US")}`;

/** The lowest prices of all regions in dollars, shown until a visitor picks a region or a currency. */
export function lowestPrices({ prices }: PricingPage) {
  const lowest = (key: "hourly_usd" | "permanent_fee" | "eor_usd") =>
    Math.min(...prices.regions.filter((region) => !region.on_request).map((region) => region[key] ?? Infinity));
  const hourly = lowest("hourly_usd");
  return {
    hourly,
    // 160 hours, rounded to end in 99. The same sum is in public/js/e5295bbb.js.
    monthly: Math.round((hourly * 160) / 100) * 100 - 1,
    fee: lowest("permanent_fee"),
    eor: lowest("eor_usd"),
  };
}

/** What {hourly} and the other prices in a text stand for. The attributes let the page's script update them. */
export function priceTokens(page: PricingPage): RichTokens {
  const { hourly, monthly, fee, eor } = lowestPrices(page);
  const from = page.plans.contract.price_before;
  return {
    hourly: { text: `${from} ${dollars(hourly)}`.trim(), attributes: { "data-rp": "c" } },
    monthly: { text: dollars(monthly), attributes: { "data-rp": "t" } },
    fee: { text: `${fee}%`, attributes: { "data-rp": "p" } },
    eor: { text: dollars(eor), attributes: { "data-rp": "e" } },
    hourly_min: { text: dollars(hourly), attributes: { "data-cmin": "" } },
    fee_min: { text: `${fee}%`, attributes: {} },
    eor_min: { text: dollars(eor), attributes: { "data-usd": eor } },
  };
}
