import type { BlogSection, LabelledItem } from "@/lib/blog/types";

/**
 * A hire page as Grow sends it (GET /public/rb2-hire/pages). Mirrors app/schemas/rb2_hire.py in
 * the backend; every field is always present (the backend fills defaults).
 * Fields marked "inline" use the blog's inline syntax (see src/lib/blog/inline.tsx).
 */

export type HireImage = { url: string; alt: string };
export type HireHeading = { kicker: string; title: string; title_highlight: string; lede: string };

/** The hiring guide's sections: the blog's types (without its FAQ) and a few of the guide's own. */
export type GuideSection =
  | Exclude<BlogSection, { type: "faq" }>
  | { id: string; type: "jd"; items: LabelledItem[]; copy_label: string }
  | { id: string; type: "flags"; items: LabelledItem[] }
  | { id: string; type: "chips"; items: LabelledItem[] }
  | { id: string; type: "columns"; items: { title: string; points: string[] }[] };

export type HireContent = {
  hero: {
    breadcrumb_parent_label: string;
    breadcrumb_parent_url: string;
    breadcrumb_label: string;
    title: string;
    title_highlight: string;
    intro: string;
    cta_label: string;
    image: HireImage;
    lens_title: string;
    lens_placeholder: string;
    lens_aria_label: string;
    suggestions: { label: string; query: string }[];
    lens_loading: string;
    lens_result_title: string;
    lens_edit_label: string;
    lens_lead_text: string;
    lens_email_placeholder: string;
    lens_lead_button: string;
    lens_lead_success: string;
    stats: { prefix: string; value: string; suffix: string; label: string }[];
  };
  subnav: Record<
    "why" | "profiles" | "how" | "vetting" | "rates" | "models" | "time_zones" | "germany" | "guide" | "faq",
    string
  >;
  why: HireHeading & {
    big_text: string;
    body: string; // inline
    glance_label: string;
    glance: { label: string; value: string }[];
    cta_label: string;
  };
  profiles: {
    title: string;
    title_highlight: string;
    intro: string;
    bigstat_value: string;
    bigstat_label: string;
    types: { key: string; label: string; note: string }[]; // note: inline
    // The vetting results on every card: "5-stage vetted", "Tech score 94/100", "English C1", "Top 3%".
    vetted_label: string;
    score_label: string;
    english_label: string;
    view_label: string;
    candidates: {
      name: string;
      available_label: string;
      title: string;
      city: string;
      country: string;
      years: string;
      hours: string;
      level: string;
      types: string[];
      time_zones: string[];
      engagements: string[];
      skills: string[];
      tech_score: string; // "94/100"
      english: string; // "C1"
      top: string; // "Top 3%"
      rate: string;
      photo: HireImage;
    }[];
    end_eyebrow: string;
    end_title: string;
    end_text: string;
    end_cta_label: string;
    empty_before: string;
    empty_link_label: string;
    empty_after: string;
  };
  how: HireHeading & {
    cta_label: string;
    steps: { when: string; title: string; text: string; chips: string[] }[];
  };
  vetting: HireHeading & {
    bignum_value: string;
    bignum_suffix: string;
    bignum_text: string;
    stages: { title: string; text: string; tag: string }[];
    card_image: HireImage;
    card_kicker: string;
    card_title: string;
    card_title_line2: string;
  };
  rates: HireHeading & {
    // Junior, mid-level, senior. public/js/hire-react-rates.js replaces the rates with those of the
    // talent location picked in the currency bar.
    tiers: { label: string; rate: string; monthly: string; text: string; bullets: string[]; flag: string }[];
    calc_title: string;
    calc_text: string;
    markets: { name: string; note: string; costs: number[] }[];
    included: string[];
    fine_print: string;
    cta_label: string;
  };
  comparison: {
    title: string;
    title_highlight: string;
    intro: string;
    columns: string[];
    rb_label: string;
    rows: { label: string; cells: string[]; rb: string }[];
  };
  models: HireHeading & {
    items: { image: HireImage; tag: string; title: string; text: string; bullets: string[] }[];
    foot_lead: string;
    foot_text: string;
    foot_cta_label: string;
  };
  time_zones: HireHeading;
  germany: HireHeading & {
    bignum_value: string;
    bignum_suffix: string;
    bignum_text: string;
    card_label: string;
    items: { title: string; text: string }[];
    cta_label: string;
  };
  skills: HireHeading & {
    core_title: string;
    groups: { label: string; items: string[] }[];
    build_title: string;
    build: string[];
  };
  guide: {
    kicker: string;
    toc_cta_title: string;
    toc_cta_text: string;
    toc_cta_label: string;
    meta: string;
    title: string;
    byline_initials: string;
    byline_text: string;
    sections: GuideSection[];
  };
  faq: {
    title: string;
    title_highlight: string;
    intro: string;
    categories: string[];
    items: { category: number; question: string; answer: string }[];
  };
  related: { label: string; links: { label: string; url: string }[] };
  service: { name: string; service_type: string; area_served: string[] };
};

export type HirePage = {
  slug: string;
  name: string;
  tech_name: string;
  seo_title: string;
  meta_description: string;
  canonical_url: string;
  noindex: boolean;
  og_image_url: string;
  content: HireContent;
  published_at: string | null;
  updated_at: string | null;
};
