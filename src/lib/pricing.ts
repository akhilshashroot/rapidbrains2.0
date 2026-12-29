import "server-only";
import { cache } from "react";
import savedCopy from "@/content/pricing.json";
import { API_BASE_URL } from "@/lib/api";
import { getJson } from "@/lib/server-json";

/** The sections of the pricing page, as edited in the CRM (RapidBrains, Pricing). */
export type PricingPage = typeof savedCopy;
export type PlanKey = "contract" | "teams" | "permanent" | "eor";
export type RichTokens = Record<string, { text: string; attributes: Record<string, string | number> }>;

export const PLAN_KEYS: PlanKey[] = ["contract", "teams", "permanent", "eor"];

/** The last content the CRM sent. On globalThis because pages and API routes do not share modules. */
const memory = globalThis as { rbPricingPage?: PricingPage };

/** Reads the content from the CRM and remembers it. */
export async function loadPricingPage(): Promise<PricingPage> {
  if (!API_BASE_URL) throw new Error("NEXT_PUBLIC_API_BASE_URL is not set.");
  const url = `${API_BASE_URL}/api/v1/public/rapidbrains/pages/pricing`;
  const sections = await getJson(url, { name: "Pricing API", timeoutMs: 10_000 });
  memory.rbPricingPage = { ...savedCopy, ...(sections as Partial<PricingPage>) };
  return memory.rbPricingPage;
}

/**
 * When the CRM does not answer, the page is built from the last content it sent. Without any, a build
 * and `next dev` use the copy in src/content; a running site throws instead, which keeps the page it
 * already has: the copy may hold old prices.
 */
export const getPricingPage = cache(async (): Promise<PricingPage> => {
  try {
    return await loadPricingPage();
  } catch (error) {
    if (memory.rbPricingPage) return memory.rbPricingPage;
    const running =
      process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
    if (running) throw error;
    console.warn(`Pricing page: using src/content/pricing.json. ${error}`);
    return savedCopy;
  }
});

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
