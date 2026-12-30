import { href, imageSrc } from "@/lib/paths";
import { getPublishedPosts } from "@/lib/blog/api";

/**
 * Grow posts for the Insights library, and for the links of the homepage's blog cards
 * (public/js/a07cc84d.js). The library script (public/js/364f1782.js) builds its
 * cards with innerHTML, so every string is HTML-escaped here, and the JSON itself is escaped
 * so it cannot close the <script> element it sits in.
 */

const escapeHtml = (value: string) =>
  value.replace(/[&<>"'`]/g, (c) => `&#${c.charCodeAt(0)};`);

const cardDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );

export default async function InsightsBlogData() {
  const posts = await getPublishedPosts();
  if (!posts.length) return null;

  const cards = posts.map((p) => ({
    ...(p.featured ? { ep: 1 } : {}),
    t: escapeHtml(p.title),
    c: escapeHtml(p.category || "Blog"),
    a: escapeHtml(p.author_name || "RapidBrains team"),
    dt: cardDate(p.published_at),
    r: p.reading_minutes,
    d: escapeHtml(p.excerpt || ""),
    h: escapeHtml(href(`/blog/${p.slug}/`)),
    ...(p.hero_image_url ? { im: escapeHtml(imageSrc(p.hero_image_url)) } : {}),
  }));

  const json = JSON.stringify(cards).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, "");
  return <script type="application/json" id="rbCmsBlogs" dangerouslySetInnerHTML={{ __html: json }} />;
}
