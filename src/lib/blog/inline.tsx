import { Fragment, type ReactNode } from "react";
import { href } from "@/lib/paths";

/**
 * The inline syntax of text written in Grow, rendered as React elements (never as HTML):
 *   **bold**   *italic*   [link text](https://example.com | /site/path/ | #anchor | mailto:...)
 * Anything else, HTML included, is shown as the plain text it is.
 */

const TOKEN = /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\*([^*\n]+?)\*/g;
const SAFE_URL = /^(https?:\/\/[^\s<>"']+|\/[^\s<>"']*|#[A-Za-z0-9_-]+|mailto:[^\s<>"']+)$/;
const SITE_HOSTS = new Set(["www.rapidbrains.com", "rapidbrains.com"]);

/** Where a link written in Grow points on the built site, or null if it is not allowed. */
export function linkTarget(url: string): { href: string; external: boolean } | null {
  if (!SAFE_URL.test(url)) return null;
  if (url.startsWith("/")) return { href: href(url), external: false };
  if (url.startsWith("#") || url.startsWith("mailto:")) return { href: url, external: false };
  try {
    const parsed = new URL(url);
    if (SITE_HOSTS.has(parsed.hostname)) {
      // Our own pages stay internal links, served from wherever the site is deployed.
      return { href: href(parsed.pathname + parsed.search + parsed.hash), external: false };
    }
  } catch {
    return null;
  }
  return { href: url, external: true };
}

export function Inline({ text }: { text: string | null | undefined }): ReactNode {
  return renderInline(text ?? "", 0);
}

function renderInline(text: string, depth: number): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const [, linkText, url, bold, italic] = m;
    if (linkText !== undefined) {
      const target = linkTarget(url);
      const label = depth < 2 ? renderInline(linkText, depth + 1) : linkText;
      out.push(
        target ? (
          <a
            key={key++}
            href={target.href}
            {...(target.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {label}
          </a>
        ) : (
          <Fragment key={key++}>{label}</Fragment>
        ),
      );
    } else if (bold !== undefined) {
      out.push(<b key={key++}>{depth < 2 ? renderInline(bold, depth + 1) : bold}</b>);
    } else if (italic !== undefined) {
      out.push(<em key={key++}>{italic}</em>);
    }
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 ? out[0] : out;
}

/** Text without its inline syntax, for meta tags, JSON-LD and the table of contents. */
export function plainText(text: string | null | undefined): string {
  return (text ?? "")
    .replace(/\[([^\]\n]+)\]\([^)\s]+\)/g, "$1")
    .replace(/\*\*|\*/g, "")
    .trim();
}

/** Text with blank lines between paragraphs, as <p> elements. */
export function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>
            <Inline text={p} />
          </p>
        ))}
    </>
  );
}
