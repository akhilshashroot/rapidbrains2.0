import "server-only";
import http from "node:http";
import https from "node:https";
import { localizePostImages } from "./images";
import type { BlogPost } from "./types";

/**
 * Published posts from Grow, read once per build (the site is a static export).
 *
 *   BLOG_API_URL  e.g. https://api.grow.haassh.com/api/v1/public/rb2-blog
 *   BLOG_API_KEY  the backend's RB2_BLOG_BUILD_KEY
 *
 * Without BLOG_API_URL the site builds with its hand-built posts only (local work, forks).
 * With it, a failed request fails the build: deploying a site with posts silently missing
 * would drop live pages from search.
 */

const TIMEOUT_MS = 30_000;
const MAX_BYTES = 50 * 1024 * 1024;

let cache: Promise<BlogPost[]> | null = null;

/**
 * GET with Node's own client rather than fetch: Next.js keeps fetch responses in .next/cache across
 * builds (statically rendered routes such as the sitemap cache them for a year), so a rebuild after
 * publishing could deploy yesterday's posts. This request is never cached.
 */
function getJson(url: string, headers: Record<string, string>): Promise<unknown> {
  const client = url.startsWith("https:") ? https : http;
  return new Promise((resolve, reject) => {
    const req = client.get(url, { headers, timeout: TIMEOUT_MS }, (res) => {
      const status = res.statusCode ?? 0;
      const chunks: Buffer[] = [];
      let size = 0;
      res.on("data", (chunk: Buffer) => {
        size += chunk.length;
        if (size > MAX_BYTES) req.destroy(new Error("Blog API response is too large."));
        else chunks.push(chunk);
      });
      res.on("end", () => {
        if (status !== 200) return reject(new Error(`Blog API answered ${status} ${res.statusMessage ?? ""}`.trim()));
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        } catch {
          reject(new Error("Blog API sent invalid JSON."));
        }
      });
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error(`Blog API did not answer within ${TIMEOUT_MS / 1000}s.`)));
    req.on("error", reject);
  });
}

async function fetchPosts(): Promise<BlogPost[]> {
  const base = process.env.BLOG_API_URL?.replace(/\/+$/, "");
  if (!base) return [];
  const key = process.env.BLOG_API_KEY;
  if (!key) throw new Error("BLOG_API_KEY is required when BLOG_API_URL is set.");

  const posts = await getJson(`${base}/posts`, { "X-Blog-Key": key, Accept: "application/json" });
  if (!Array.isArray(posts)) throw new Error("Blog API sent an unexpected response.");

  // Images are served by the site itself (public/blog/images), never from Grow.
  return localizePostImages(posts as BlogPost[]);
}

/**
 * Every published post, newest first. Fetched once per build and shared by all pages; in `next dev`
 * it is read again on every page load, so a post published in Grow shows without restarting.
 */
export function getPublishedPosts(): Promise<BlogPost[]> {
  if (process.env.NODE_ENV === "development") return fetchPosts();
  cache ??= fetchPosts();
  return cache;
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  return (await getPublishedPosts()).find((p) => p.slug === slug);
}
