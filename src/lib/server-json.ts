import "server-only";
import http from "node:http";
import https from "node:https";

const MAX_BYTES = 50 * 1024 * 1024;

/**
 * GET with Node's own client rather than fetch: Next.js keeps fetch responses in .next/cache across
 * builds (statically rendered routes such as the sitemap cache them for a year), so a rebuild after
 * publishing could deploy yesterday's content. This request is never cached.
 *
 * `name` is used in the error messages, such as "Blog API".
 */
export function getJson(
  url: string,
  { name, headers = {}, timeoutMs = 30_000 }: { name: string; headers?: Record<string, string>; timeoutMs?: number },
): Promise<unknown> {
  const client = url.startsWith("https:") ? https : http;
  return new Promise((resolve, reject) => {
    const options = { headers: { Accept: "application/json", ...headers }, timeout: timeoutMs };
    const req = client.get(url, options, (res) => {
      const status = res.statusCode ?? 0;
      const chunks: Buffer[] = [];
      let size = 0;
      res.on("data", (chunk: Buffer) => {
        size += chunk.length;
        if (size > MAX_BYTES) req.destroy(new Error(`${name} response is too large.`));
        else chunks.push(chunk);
      });
      res.on("end", () => {
        if (status !== 200) return reject(new Error(`${name} answered ${status} ${res.statusMessage ?? ""}`.trim()));
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        } catch {
          reject(new Error(`${name} sent invalid JSON.`));
        }
      });
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error(`${name} did not answer within ${timeoutMs / 1000}s.`)));
    req.on("error", reject);
  });
}
