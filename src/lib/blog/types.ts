/**
 * Blog posts written in Grow (CRM) and read at build time. Mirrors the backend schema
 * (crm fastapi: app/schemas/rb2_blog.py). Text fields use the inline syntax in ./inline.tsx.
 */

export type LabelledItem = { label?: string | null; text: string };
export type TitledItem = { title: string; text: string };
export type QuestionItem = { question: string; answer: string };

type Base<T extends string> = { id: string; type: T };

export type BlogSection =
  | (Base<"takeaways"> & { title: string; items: LabelledItem[] })
  | (Base<"lede"> & { text: string })
  | (Base<"heading"> & { level: 2 | 3; text: string; anchor: string; number?: string | null })
  | (Base<"paragraph"> & { text: string })
  | (Base<"list"> & { style: "bullets" | "steps"; items: LabelledItem[] })
  | (Base<"checklist"> & { title: string; items: LabelledItem[] })
  | (Base<"table"> & {
      caption?: string | null;
      columns: string[];
      rows: string[][];
      row_headers: boolean;
      highlight_last: boolean;
    })
  | (Base<"cards"> & { items: TitledItem[] })
  | (Base<"definitions"> & { items: TitledItem[] })
  | (Base<"questions"> & { items: QuestionItem[] })
  | (Base<"callout"> & { tone: "info" | "warn"; title: string; text: string })
  | (Base<"quote"> & { text: string; cite?: string | null })
  | (Base<"cta"> & { title: string; text: string; button_label: string; button_url: string })
  | (Base<"also_read"> & { title: string; url: string })
  | (Base<"image"> & { url: string; alt: string; caption?: string | null; width?: number | null; height?: number | null })
  | (Base<"faq"> & { title: string; items: QuestionItem[] });

/** A post as cards and listings need it. Legacy (hand-built) posts share this shape. */
export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  tags: string[];
  featured: boolean;
  hero_image_url: string | null;
  hero_image_alt: string | null;
  author_name: string | null;
  reading_minutes: number;
  published_at: string;
  updated_at: string | null;
};

export type BlogPost = BlogCard & {
  title_accent: string | null;
  seo_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  noindex: boolean;
  hero_image_width: number | null;
  hero_image_height: number | null;
  author_role: string | null;
  author_bio: string | null;
  word_count: number;
  sections: BlogSection[];
};
