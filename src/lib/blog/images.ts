import "server-only";
import { createImageStore, isRemote } from "@/lib/site-images";
import type { BlogPost } from "./types";

/**
 * Post images (the banner and image sections) are stored in public/blog/images and the post points
 * there, so the live site never loads images from Grow (see site-images.ts).
 */

export const BLOG_IMAGE_PATH = "/blog/images";
const storeImage = createImageStore("blog/images", "rb2_blog");

async function localize(url: string | null | undefined, slug: string): Promise<string | null> {
  if (!url) return url ?? null;
  if (!isRemote(url)) return url;
  try {
    return await storeImage(url);
  } catch (err) {
    // Same rule as the posts themselves: fail the build rather than deploy a post with a broken image.
    throw new Error(`Blog post "${slug}": could not store image ${url}: ${(err as Error).message}`);
  }
}

/** The posts with every image moved into the site (public/blog/images) and pointed at there. */
export async function localizePostImages(posts: BlogPost[]): Promise<BlogPost[]> {
  return Promise.all(
    posts.map(async (post) => ({
      ...post,
      hero_image_url: await localize(post.hero_image_url, post.slug),
      sections: await Promise.all(
        (post.sections ?? []).map(async (s) =>
          s.type === "image" ? { ...s, url: (await localize(s.url, post.slug)) ?? "" } : s,
        ),
      ),
    })),
  );
}
