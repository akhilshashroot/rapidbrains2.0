import "server-only";
import { cache } from "react";
import { API_BASE_URL } from "@/lib/api";
import { getJson } from "@/lib/server-json";

/** The last content the CRM sent. On globalThis because pages and API routes do not share modules. */
const memory = ((globalThis as { rbCrmContent?: Map<string, unknown> }).rbCrmContent ??= new Map());

type Options<T> = {
  /** Used in messages, such as "Pricing page". */
  name: string;
  /** Below /api/v1 of the CRM backend. */
  path: string;
  /** The content as it was when the page was made, in src/content. */
  savedCopy: T;
  /** Turns the answer into the content. By default the answer is the content. */
  merge?: (answer: unknown) => T;
};

/** Content of a page that is edited in the CRM. */
export function crmContent<T>({ name, path, savedCopy, merge = (answer) => answer as T }: Options<T>) {
  /** Reads the content from the CRM and remembers it. */
  async function load(): Promise<T> {
    if (!API_BASE_URL) throw new Error("NEXT_PUBLIC_API_BASE_URL is not set.");
    const content = merge(await getJson(`${API_BASE_URL}/api/v1${path}`, { name, timeoutMs: 10_000 }));
    memory.set(path, content);
    return content;
  }

  /**
   * When the CRM does not answer, the page is built from the last content it sent. Without any, a build
   * and `next dev` use the copy in src/content; a running site throws instead, which keeps the page it
   * already has: the copy may be old.
   */
  const get = cache(async (): Promise<T> => {
    try {
      return await load();
    } catch (error) {
      if (memory.has(path)) return memory.get(path) as T;
      const running =
        process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
      if (running) throw error;
      console.warn(`${name}: using the copy in src/content. ${error}`);
      return savedCopy;
    }
  });

  return { load, get };
}
