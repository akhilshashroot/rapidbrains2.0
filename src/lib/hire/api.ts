import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { getJson } from "@/lib/server-json";
import { localizeHireImages } from "./images";
import type { HirePage } from "./types";

/**
 * Published hire pages from Grow, read once per build (the site is a static export).
 *
 *   HIRE_API_URL  e.g. https://api.grow.haassh.com/api/v1/public/rb2-hire
 *                 (default: BLOG_API_URL with rb2-blog replaced by rb2-hire)
 *   BLOG_API_KEY  the backend's RB2_BLOG_BUILD_KEY, shared with the blog
 *
 * Without either address the site builds with its hand-built hire pages only. With one, a failed
 * request fails the build: deploying with pages silently missing would drop them from search.
 */

let cache: Promise<HirePage[]> | null = null;

function apiBase(): string | undefined {
  const explicit = process.env.HIRE_API_URL?.replace(/\/+$/, "");
  if (explicit) return explicit;
  const blog = process.env.BLOG_API_URL?.replace(/\/+$/, "");
  return blog && /\/rb2-blog$/.test(blog) ? blog.replace(/\/rb2-blog$/, "/rb2-hire") : undefined;
}

/** A page built by hand in src/app/hire/<slug>/ keeps its address; Grow cannot replace it. */
export function isHandBuilt(slug: string): boolean {
  return existsSync(path.join(process.cwd(), "src", "app", "hire", slug));
}

async function fetchPages(): Promise<HirePage[]> {
  const base = apiBase();
  if (!base) return [];
  const key = process.env.BLOG_API_KEY;
  if (!key) throw new Error("BLOG_API_KEY is required when the hire pages API is set.");

  let pages: unknown;
  try {
    pages = await getJson(`${base}/pages`, { name: "Hire pages API", headers: { "X-Blog-Key": key } });
  } catch (err) {
    // A backend from before hire pages existed: there are none to build. Any other failure stops the build.
    if (/answered 404\b/.test((err as Error).message)) {
      console.warn("Hire pages API not found (404): building without Grow hire pages.");
      return [];
    }
    throw err;
  }
  if (!Array.isArray(pages)) throw new Error("Hire pages API sent an unexpected response.");

  // Images are served by the site itself (public/hire/images), never from Grow.
  return localizeHireImages((pages as HirePage[]).filter((p) => !isHandBuilt(p.slug)));
}

/** Every published page. Fetched once per build; in `next dev` it is read on every page load. */
export function getHirePages(): Promise<HirePage[]> {
  if (process.env.NODE_ENV === "development") return fetchPages();
  cache ??= fetchPages();
  return cache;
}

export async function getHirePage(slug: string): Promise<HirePage | undefined> {
  return (await getHirePages()).find((p) => p.slug === slug);
}
