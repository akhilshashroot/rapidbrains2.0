import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-79ac014e.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/shared-280fb78f.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import "@/styles/blog-cms.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import JsonLd from "@/components/common/json-ld";
import SiteFonts from "@/components/common/site-fonts";
import PageScripts from "@/components/common/page-scripts";
import SiteHeader from "@/components/layout/site-header";
import ContentSectionSection from "@/components/common/content-section";
import CallbackSection from "@/components/common/callback";
import SiteFooter from "@/components/layout/site-footer";
import { BlogPostBody, BlogPostHero, RelatedPosts, blogJsonLd, pickRelated } from "@/components/blog/blog-post";
import { getPost, getPublishedPosts } from "@/lib/blog/api";
import { absoluteUrl } from "@/lib/paths";

/**
 * Blog posts written in Grow. Every published post is rendered to static HTML at build time;
 * any other slug is a 404 (the site is a static export, there is no server to render it later).
 */
export const dynamicParams = false;

// A static export needs at least one path; with no posts yet this one renders as a 404 page.
const NO_POSTS_PLACEHOLDER = "_no-posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: NO_POSTS_PLACEHOLDER }];
}

const postPath = (slug: string) => `/blog/${slug}/`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Not found", robots: { index: false, follow: false } };

  const title = post.seo_title || `${post.title} | ${siteConfig.name}`;
  const description = post.meta_description || post.excerpt || undefined;
  const canonical = post.canonical_url || postPath(post.slug);
  const images = post.hero_image_url
    ? [
        {
          url: absoluteUrl(post.hero_image_url),
          width: post.hero_image_width ?? undefined,
          height: post.hero_image_height ?? undefined,
          alt: post.hero_image_alt || post.title,
        },
      ]
    : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    authors: post.author_name ? [{ name: post.author_name }] : undefined,
    keywords: post.tags.length ? post.tags : undefined,
    // Left out otherwise, so that the setting of the whole site (src/app/layout.tsx) applies.
    ...(post.noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      type: "article",
      title,
      description,
      url: postPath(post.slug),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      publishedTime: post.published_at,
      modifiedTime: post.updated_at || post.published_at,
      authors: post.author_name ? [post.author_name] : undefined,
      section: post.category || undefined,
      tags: post.tags,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images?.map((i) => i.url) },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getPost(slug), getPublishedPosts()]);
  if (!post) notFound();

  const url = `${siteConfig.url}${postPath(post.slug)}`;
  const related = pickRelated(post, posts);

  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      {blogJsonLd(post, url).map((item, i) => (
        <JsonLd key={i} json={JSON.stringify(item)} />
      ))}
      <div className="page">
        <SiteHeader />
        <main id="top">
          <div className="bp-progress" aria-hidden="true">
            <i id="bpBar" />
          </div>
          <BlogPostHero post={post} />
          <BlogPostBody post={post} url={url} />
          <RelatedPosts posts={related} />
          <ContentSectionSection />
        </main>
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={["/js/0f0050b4.js", "/js/d780dcd0.js", "/js/27223ab1.js", "/js/c9271cb2.js"]} />
    </>
  );
}
