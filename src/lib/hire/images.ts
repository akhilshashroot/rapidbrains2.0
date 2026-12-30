import "server-only";
import { createImageStore, isRemote } from "@/lib/site-images";
import type { HirePage } from "./types";

/**
 * Every image of a hire page (hero, profile photos, vetting card, hiring models, guide, sharing image) is
 * stored in public/hire/images and the page points there, so the live site never loads images
 * from Grow (see site-images.ts).
 */

const storeImage = createImageStore("hire/images", "rb2_hire");

async function localize(url: string, slug: string): Promise<string> {
  if (!url || !isRemote(url)) return url;
  try {
    return await storeImage(url);
  } catch (err) {
    // Fail the build rather than deploy a page with a broken image.
    throw new Error(`Hire page "${slug}": could not store image ${url}: ${(err as Error).message}`);
  }
}

export async function localizeHireImages(pages: HirePage[]): Promise<HirePage[]> {
  return Promise.all(
    pages.map(async (page) => {
      const c = page.content;
      const at = (url: string) => localize(url, page.slug);
      const [heroUrl, cardUrl, ogUrl, photos, models, guideSections] = await Promise.all([
        at(c.hero.image.url),
        at(c.vetting.card_image.url),
        at(page.og_image_url),
        Promise.all(c.profiles.candidates.map((p) => at(p.photo.url))),
        Promise.all(c.models.items.map((m) => at(m.image.url))),
        Promise.all(c.guide.sections.map(async (s) => (s.type === "image" ? { ...s, url: await at(s.url) } : s))),
      ]);
      return {
        ...page,
        og_image_url: ogUrl,
        content: {
          ...c,
          hero: { ...c.hero, image: { ...c.hero.image, url: heroUrl } },
          vetting: { ...c.vetting, card_image: { ...c.vetting.card_image, url: cardUrl } },
          profiles: {
            ...c.profiles,
            candidates: c.profiles.candidates.map((p, i) => ({ ...p, photo: { ...p.photo, url: photos[i] } })),
          },
          guide: { ...c.guide, sections: guideSections },
          models: { ...c.models, items: c.models.items.map((m, i) => ({ ...m, image: { ...m.image, url: models[i] } })) },
        },
      };
    }),
  );
}
