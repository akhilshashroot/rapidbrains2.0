import type { HireContent, HireHeading } from "./types";

/**
 * A page written in Grow may leave anything blank. Nothing blank is rendered: no empty heading,
 * button, card or list, and a section with nothing written in it is left off the page altogether.
 */

/** True when at least one value holds something: text that is not only spaces, or a list with items. */
export const filled = (...values: (string | readonly unknown[] | null | undefined)[]) =>
  values.some((v) => (Array.isArray(v) ? v.length > 0 : String(v ?? "").trim() !== ""));

export const headingFilled = (h: HireHeading) => filled(h.kicker, h.title, h.title_highlight, h.lede);

export const tierFilled = (t: HireContent["rates"]["tiers"][number]) =>
  filled(t.label, t.rate, t.monthly, t.text, t.bullets, t.flag);

/** The cost estimator compares with a local hire, so it needs at least one market. */
export const estimatorShown = (rates: HireContent["rates"]) => rates.markets.length > 0;

/** Which sections the page shows, for the page itself and for the "On this page" bar. */
export function shownSections(c: HireContent): Record<keyof HireContent["subnav"] | "comparison" | "skills" | "related", boolean> {
  return {
    why: headingFilled(c.why) || filled(c.why.big_text, c.why.body, c.why.glance_label, c.why.glance, c.why.cta_label),
    profiles: filled(
      c.profiles.title, c.profiles.title_highlight, c.profiles.intro, c.profiles.bigstat_value,
      c.profiles.bigstat_label, c.profiles.candidates, c.profiles.note_text, c.profiles.note_link_label,
    ),
    how: headingFilled(c.how) || filled(c.how.cta_label, c.how.steps),
    vetting:
      headingFilled(c.vetting) ||
      filled(
        c.vetting.bignum_value, c.vetting.bignum_text, c.vetting.stages, c.vetting.card_image.url,
        c.vetting.card_kicker, c.vetting.card_title, c.vetting.card_title_line2, c.vetting.card_text,
      ),
    // The ticks, fine print and button sit inside the estimator, so they need it too.
    rates: headingFilled(c.rates) || c.rates.tiers.some(tierFilled) || estimatorShown(c.rates),
    comparison: filled(c.comparison.title, c.comparison.title_highlight, c.comparison.intro, c.comparison.rows),
    models: headingFilled(c.models) || filled(c.models.items, c.models.foot_lead, c.models.foot_text, c.models.foot_cta_label),
    // Below the heading the section is the same on every page (the overlap planner).
    time_zones: headingFilled(c.time_zones),
    germany:
      headingFilled(c.germany) ||
      filled(c.germany.bignum_value, c.germany.bignum_text, c.germany.card_label, c.germany.items, c.germany.cta_label),
    skills: headingFilled(c.skills) || filled(c.skills.core_title, c.skills.groups, c.skills.build_title, c.skills.build),
    guide: c.guide.sections.length > 0,
    faq: filled(c.faq.title, c.faq.title_highlight, c.faq.intro, c.faq.items),
    related: c.related.links.length > 0,
  };
}
