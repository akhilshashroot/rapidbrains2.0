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
