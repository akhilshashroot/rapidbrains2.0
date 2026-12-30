import { linkTarget } from "@/lib/blog/inline";

/** A link written in Grow, as an href for the built site. "#" (no target yet) stays "#". */
export function pageLink(url: string | null | undefined): string {
  if (!url || url === "#") return "#";
  return linkTarget(url)?.href ?? "#";
}

/** Extra attributes for a link that leaves the site. */
export function external(url: string | null | undefined): { target?: string; rel?: string } {
  return url && linkTarget(url)?.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

/**
 * Inline syntax (**bold**, *italic*, [text](url)) as escaped HTML, for text the page script puts
 * into the page itself (the developer-type notes). Everything else is escaped.
 */
export function inlineHtml(text: string): string {
  const TOKEN = /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\*([^*\n]+?)\*/g;
  let out = "";
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    out += escapeHtml(text.slice(last, start));
    const [, linkText, url, bold, italic] = m;
    if (linkText !== undefined) {
      const target = linkTarget(url);
      out += target
        ? `<a href="${escapeHtml(target.href)}"${target.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(linkText)}</a>`
        : escapeHtml(linkText);
    } else if (bold !== undefined) {
      out += `<b>${escapeHtml(bold)}</b>`;
    } else if (italic !== undefined) {
      out += `<em>${escapeHtml(italic)}</em>`;
    }
    last = start + m[0].length;
  }
  return out + escapeHtml(text.slice(last));
}

/** "$19–24" → [19, 24]; the first and last number in the text. */
export function rateRange(rate: string): [number, number] | null {
  const nums = (rate.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  if (!nums.length) return null;
  return [nums[0], nums[nums.length - 1]];
}
