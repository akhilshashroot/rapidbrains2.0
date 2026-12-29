import { siteConfig } from "@/config/site";

/** Sub-path the site is served from (set on GitHub Pages), otherwise empty. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** URL of a file in /public. */
export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}

/** URL of an internal page, for plain anchors. */
export function href(path: string) {
  return `${BASE_PATH}${path}`;
}

const isAbsolute = (url: string) => /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//");

/** src for an image that is either a file in /public (e.g. /blog/images/...) or a full address. */
export function imageSrc(url: string) {
  return isAbsolute(url) ? url : asset(url);
}

/** Full address of a site path, for metadata, structured data and the sitemap. */
export function absoluteUrl(url: string) {
  if (isAbsolute(url)) return url;
  const site = siteConfig.url.replace(/\/+$/, "");
  return `${site}${url.startsWith("/") ? url : `/${url}`}`;
}
