export const siteConfig = {
  name: "RapidBrains",
  title: "RapidBrains | Recruitment & Talent Solutions",
  description:
    "RapidBrains connects talented professionals with leading employers. Explore recruitment and staffing solutions built to hire faster and smarter.",
  // TODO: replace with the production domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
} as const;
