/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { siteConfig } from "@/config/site";
import { absoluteUrl, href, imageSrc } from "@/lib/paths";
import { plainText } from "@/lib/blog/inline";
import type { BlogCard, BlogPost, BlogSection } from "@/lib/blog/types";
import { BlogSectionView } from "./blog-sections";

/** "10 Dec 2026", in UTC so a build anywhere prints the same date. */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}

const isoDay = (iso: string) => iso.slice(0, 10);

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function slugify(text: string) {
  return plainText(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Table of contents entries (H2s, as the site script builds it) and anchors for definition titles. */
function outline(sections: BlogSection[]) {
  const used = new Set<string>(["faq"]);
  sections.forEach((s) => s.type === "heading" && used.add(s.anchor));
  const anchors = new Map<string, string>();
  const toc: { id: string; text: string }[] = [];
  let faqSeen = false;
  for (const s of sections) {
    if (s.type === "heading" && s.level === 2) toc.push({ id: s.anchor, text: plainText(s.text) });
    if (s.type === "faq" && !faqSeen) {
      faqSeen = true;
      toc.push({ id: "faq", text: plainText(s.title) });
    }
    if (s.type === "definitions") {
      s.items.forEach((item, i) => {
        const base = slugify(item.title) || "definition";
        let id = base;
        for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
        used.add(id);
        anchors.set(`${s.id}:${i}`, id);
      });
    }
  }
  return { toc, anchors };
}

function Title({ title, accent }: { title: string; accent: string | null }) {
  const at = accent ? title.lastIndexOf(accent) : -1;
  if (!accent || at < 0) return <h1>{title}</h1>;
  return (
    <h1>
      {title.slice(0, at)}
      <span>{accent}</span>
      {title.slice(at + accent.length)}
    </h1>
  );
}

function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <aside className="bp-share" aria-label="Share this article">
      <span>Share</span>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} data-share="li" aria-label="Share on LinkedIn" {...external}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9v10M6 5.5v.01M10 19v-6a3 3 0 0 1 6 0v6M10 13v-4" />
        </svg>
      </a>
      <a href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} data-share="x" aria-label="Share on X" {...external}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} data-share="fb" aria-label="Share on Facebook" {...external}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
        </svg>
      </a>
      <button type="button" id="bpCopy" aria-label="Copy link">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        </svg>
      </button>
    </aside>
  );
}

export function BlogPostHero({ post }: { post: BlogPost }) {
  const author = post.author_name || siteConfig.name;
  return (
    <section className="rb-hg rb-hg-none hod-hero bp-hero">
      <div className="wrap bp-head">
        <nav className="hod-crumbs" aria-label="Breadcrumb">
          <a href={href("/")}>Home</a>
          <span>/</span>
          <a href={href("/insights/")}>Insights</a>
          <span>/</span>
          <a href={href("/insights/#blogs")}>Blogs</a>
          <span>/</span>
          <b aria-current="page">{post.title_accent || post.title}</b>
        </nav>
        {post.category ? (
          <a className="bp-cat" href={href("/insights/#blogs")}>
            {post.category}
          </a>
        ) : null}
        <Title title={post.title} accent={post.title_accent} />
        <div className="bp-meta">
          <div className="bp-author">
            <span className="bp-av" aria-hidden="true">
              {initials(author)}
            </span>
            <div>
              <b>{author}</b>
              {post.author_role ? <small>{post.author_role}</small> : null}
            </div>
          </div>
          <ul>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M4 10h16M9 3v4M15 3v4" />
              </svg>
              {"Published "}
              <time dateTime={isoDay(post.published_at)}>{formatDate(post.published_at)}</time>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l3 2" />
              </svg>
              <span id="bpRead">{post.reading_minutes} min read</span>
            </li>
          </ul>
        </div>
        {post.hero_image_url ? (
          <figure className="bp-banner">
            <img
              src={imageSrc(post.hero_image_url)}
              alt={post.hero_image_alt || post.title}
              width={post.hero_image_width ?? 1200}
              height={post.hero_image_height ?? 630}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        ) : null}
      </div>
    </section>
  );
}

export function BlogPostBody({ post, url }: { post: BlogPost; url: string }) {
  const { toc, anchors } = outline(post.sections);
  const author = post.author_name || siteConfig.name;
  const firstName = author.split(/\s+/)[0];
  let faqCount = 0;
  const tocItems = toc.map((t) => (
    <li key={t.id}>
      <a href={`#${t.id}`}>{t.text}</a>
    </li>
  ));

  return (
    <section className="bp-body">
      <div className="wrap bp-grid">
        <ShareLinks url={url} title={post.title} />
        <article className="bp-article" id="bpArticle">
          {toc.length ? (
            <details className="bp-toc-m">
              <summary>On this page</summary>
              <ol className="bp-toc-list">{tocItems}</ol>
            </details>
          ) : null}
          {post.sections.map((section) => (
            <BlogSectionView
              key={section.id}
              section={section}
              anchors={anchors}
              faqIndex={section.type === "faq" ? faqCount++ : -1}
            />
          ))}
          <div className="bp-foot">
            {post.tags.length ? (
              <div className="bp-tags">
                {post.tags.map((tag) => (
                  <a key={tag} href={href("/insights/#blogs")}>
                    {tag}
                  </a>
                ))}
              </div>
            ) : null}
            <div className="bp-helpful" id="bpHelpful">
              <span>Was this article helpful?</span>
              <button type="button" data-h="yes">
                Yes
              </button>
              <button type="button" data-h="no">
                No
              </button>
            </div>
          </div>
          <div className="bp-authorcard">
            <span className="bp-av bp-av--lg" aria-hidden="true">
              {initials(author)}
            </span>
            <div>
              <small>Written by</small>
              <b>{author}</b>
              {post.author_bio ? <p>{post.author_bio}</p> : null}
              <a className="hod-link" href={href("/insights/#blogs")}>
                More from {firstName}
              </a>
            </div>
          </div>
        </article>
        <aside className="bp-rail">
          {toc.length ? (
            <div className="bp-toc">
              <span className="sf-eyebrow">On this page</span>
              <ol className="bp-toc-list" id="bpToc">
                {tocItems}
              </ol>
            </div>
          ) : null}
          <div className="bp-railcta">
            <b>Need engineers in your sprints this week?</b>
            <p>Vetted talent onboarded in 24 hours, IP assigned from day one.</p>
            <a className="btn" href="#callback">
              Find Talent
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function RelatedPosts({ posts }: { posts: BlogCard[] }) {
  if (!posts.length) return null;
  return (
    <section className="content-section bp-related">
      <div className="wrap">
        <div className="hod-section-head">
          <div>
            <h2>
              {"You might "}
              <span className="muted-word">also like.</span>
            </h2>
          </div>
          <a className="hod-link" href={href("/insights/#blogs")}>
            All blogs
          </a>
        </div>
        <div className="bp-rel-grid">
          {posts.map((p) => (
            <a className="bp-rel" key={p.slug} href={href(`/blog/${p.slug}/`)}>
              <div className="bp-rel-img">
                {p.hero_image_url ? (
                  <img src={imageSrc(p.hero_image_url)} alt={p.hero_image_alt || p.title} loading="lazy" decoding="async" />
                ) : null}
              </div>
              <div>
                <small>
                  {[p.category, `${p.reading_minutes} min read`].filter(Boolean).join(" · ")}
                </small>
                <b>{p.title}</b>
                <span>{formatDate(p.published_at)}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Up to three other posts: same category first, then the newest. */
export function pickRelated(post: BlogCard, all: BlogCard[], count = 3): BlogCard[] {
  const others = all.filter((p) => p.slug !== post.slug);
  const byDate = (a: BlogCard, b: BlogCard) => b.published_at.localeCompare(a.published_at);
  const same = others.filter((p) => post.category && p.category === post.category).sort(byDate);
  const rest = others.filter((p) => !same.includes(p)).sort(byDate);
  return [...same, ...rest].slice(0, count);
}

/** Structured data: breadcrumbs, the article and (when present) its FAQ. */
export function blogJsonLd(post: BlogPost, url: string): object[] {
  const description = post.meta_description || post.excerpt || undefined;
  const graph: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${siteConfig.url}/insights/` },
        { "@type": "ListItem", position: 3, name: "Blogs", item: `${siteConfig.url}/insights/#blogs` },
        { "@type": "ListItem", position: 4, name: post.title },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title.slice(0, 110),
      description,
      image: post.hero_image_url
        ? {
            "@type": "ImageObject",
            url: absoluteUrl(post.hero_image_url),
            width: post.hero_image_width ?? undefined,
            height: post.hero_image_height ?? undefined,
          }
        : undefined,
      datePublished: post.published_at,
      dateModified: post.updated_at || post.published_at,
      author: { "@type": "Person", name: post.author_name || siteConfig.name, jobTitle: post.author_role || undefined },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: `${siteConfig.url}/`,
        logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon.png` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      articleSection: post.category || undefined,
      keywords: post.tags.length ? post.tags.join(", ") : undefined,
      wordCount: post.word_count || undefined,
      inLanguage: "en",
    },
  ];
  const faq = post.sections.find((s) => s.type === "faq");
  if (faq && faq.type === "faq") {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: plainText(item.question),
        acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
      })),
    });
  }
  return graph;
}
