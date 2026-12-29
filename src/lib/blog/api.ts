import "server-only";
import http from "node:http";
import https from "node:https";
import { localizePostImages } from "./images";
import { getJson } from "@/lib/server-json";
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

let cache: Promise<BlogPost[]> | null = null;

async function fetchPosts(): Promise<BlogPost[]> {
  const base = process.env.BLOG_API_URL?.replace(/\/+$/, "");
  if (!base) return [];
  const key = process.env.BLOG_API_KEY;
  if (!key) throw new Error("BLOG_API_KEY is required when BLOG_API_URL is set.");

  const posts = await getJson(`${base}/posts`, { name: "Blog API", headers: { "X-Blog-Key": key } });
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
