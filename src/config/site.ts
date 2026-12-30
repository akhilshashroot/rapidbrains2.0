export const siteConfig = {
  name: "RapidBrains",
  title: "RapidBrains | Recruitment & Talent Solutions",
  description:
    "RapidBrains connects talented professionals with leading employers. Explore recruitment and staffing solutions built to hire faster and smarter.",
  // Matches the canonical URLs in the original site.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rapidbrains.com",
  locale: "en_US",
  // Search engines may index the site only where SITE_INDEXING=true, which is the live site.
  // Read when the site is built. next.config.ts reads it too.
  indexable: process.env.SITE_INDEXING === "true",
} as const;
