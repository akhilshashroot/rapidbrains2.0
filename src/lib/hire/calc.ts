import { rateRange } from "./links";
import type { HireContent } from "./types";

/**
 * The cost estimator's numbers, the same way public/js/hire-page.js works them out, so the page
 * shows the right figures before the script runs (and to visitors without JavaScript).
 */

const HOURS_A_MONTH = 173;
const LEVELS = ["Junior", "Mid-level", "Senior", "Lead"];

/** Hourly midpoint of each tier: "$32–42" → 37. */
export function tierMidpoints(rates: HireContent["rates"]): number[] {
  return rates.tiers.map((t) => {
    const r = rateRange(t.rate);
    return r ? (r[0] + r[1]) / 2 : 0;
  });
}

const money = (n: number) => `$${(Math.round(n / 10) * 10).toLocaleString("en-US")}`;

/** Senior, full-time, 2 developers, 6 months, compared with the first market: the script's start. */
export function initialEstimate(rates: HireContent["rates"], tech: string) {
  const level = 2;
  const size = 2;
  const months = 6;
  const market = rates.markets[0];
  const rb = (tierMidpoints(rates)[level] ?? 0) * HOURS_A_MONTH * size;
  const local = (market?.costs[level] ?? 0) * size;
  const saving = Math.max(0, local - rb);
  const max = Math.max(rb, local) || 1;
  return {
    monthly: money(rb),
    local: money(local),
    saving: money(saving * months),
    savingPct: `${local ? Math.round((saving / local) * 100) : 0}%`,
    rbBar: `${(rb / max) * 100}%`,
    localBar: `${(local / max) * 100}%`,
    localLabel: `Local hire, ${market?.name ?? ""}${market?.note ? ` ${market.note}` : ""}`,
    summary: `${size} × ${LEVELS[level]}${tech ? ` ${tech}` : ""} · Full-time`,
  };
}
