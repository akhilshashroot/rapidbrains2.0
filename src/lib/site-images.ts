import "server-only";
import { createHash } from "node:crypto";
import { mkdir, rename, stat, writeFile } from "node:fs/promises";
import http from "node:http";
import https from "node:https";
import path from "node:path";

/**
 * Images written in Grow are kept in the site itself: each one is downloaded once into a folder of
 * public/ (public/blog/images, public/hire/images) and the page then points at that path, so the
 * live site never loads images from Grow. Files already there are reused; the export copies public/
 * into out/ after the pages are rendered, so images fetched during the build ship with it.
 *
 * Grow uploads (…/static/<grow folder>/YYYY/MM/name.webp) keep their YYYY/MM/name.webp path; any
 * other address is stored under ext/<hash>.<ext>.
 */

const PUBLIC_DIR = path.join(process.cwd(), "public");
const TIMEOUT_MS = 30_000;
const MAX_BYTES = 15 * 1024 * 1024;
const MAX_REDIRECTS = 3;
const EXTENSIONS: Record<string, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};

export const isRemote = (url: string) => /^https?:\/\//i.test(url);

/** Where a remote image is stored, relative to its folder (forward slashes). */
function localName(url: string, growFolder: string): string {
  const { pathname } = new URL(url);
  const grow = pathname.match(new RegExp(`/static/${growFolder}/(\\d{4})/(\\d{2})/([A-Za-z0-9._-]+\\.[A-Za-z0-9]+)$`));
  if (grow) return `${grow[1]}/${grow[2]}/${grow[3]}`;
  const hash = createHash("sha1").update(url).digest("hex").slice(0, 20);
  const ext = pathname.match(/\.(webp|jpe?g|png|gif|avif|svg)$/i)?.[1].toLowerCase();
  return `ext/${hash}.${ext ?? "img"}`;
}

function download(url: string, redirects = 0): Promise<{ body: Buffer; type: string }> {
  const client = url.startsWith("https:") ? https : http;
  return new Promise((resolve, reject) => {
    const req = client.get(url, { timeout: TIMEOUT_MS, headers: { Accept: "image/*" } }, (res) => {
      const status = res.statusCode ?? 0;
      if (status >= 300 && status < 400 && res.headers.location) {
        res.resume();
        if (redirects >= MAX_REDIRECTS) return reject(new Error(`too many redirects for ${url}`));
        return resolve(download(new URL(res.headers.location, url).toString(), redirects + 1));
      }
      if (status !== 200) {
        res.resume();
        return reject(new Error(`${url} answered ${status}`));
      }
      const type = String(res.headers["content-type"] ?? "").split(";")[0].trim().toLowerCase();
      if (!type.startsWith("image/")) {
        res.resume();
        return reject(new Error(`${url} is not an image (${type || "no content type"})`));
      }
      const chunks: Buffer[] = [];
      let size = 0;
      res.on("data", (chunk: Buffer) => {
        size += chunk.length;
        if (size > MAX_BYTES) req.destroy(new Error(`${url} is larger than ${MAX_BYTES / 1024 / 1024} MB`));
        else chunks.push(chunk);
      });
      res.on("end", () => resolve({ body: Buffer.concat(chunks), type }));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error(`${url} did not answer within ${TIMEOUT_MS / 1000}s`)));
    req.on("error", reject);
  });
}

const exists = (file: string) => stat(file).then((s) => s.isFile() && s.size > 0, () => false);

export type ImageStore = (url: string) => Promise<string>;

/**
 * A store for one folder of public/, e.g. createImageStore("blog/images", "rb2_blog"). Calling it
 * with an image address stores the image there (once) and resolves its site path, such as
 * /blog/images/2026/12/x.webp.
 */
export function createImageStore(folder: string, growFolder: string): ImageStore {
  const sitePath = `/${folder}`;
  const IMAGE_DIR = path.join(PUBLIC_DIR, ...folder.split("/"));
  // One download per address per process, however many pages ask for it.
  const pending = new Map<string, Promise<string>>();

  return function storeImage(url: string): Promise<string> {
    let job = pending.get(url);
    if (!job) {
      job = (async () => {
        let name = localName(url, growFolder);
        let file = path.join(IMAGE_DIR, ...name.split("/"));
        if (name.endsWith(".img")) {
          // Unknown extension: decide it from the content type, then look for it again.
          const known = Object.values(EXTENSIONS).map((ext) => name.replace(/\.img$/, `.${ext}`));
          const found = await Promise.all(known.map((n) => exists(path.join(IMAGE_DIR, ...n.split("/")))));
          const hit = known[found.indexOf(true)];
          if (hit) return `${sitePath}/${hit}`;
        } else if (await exists(file)) {
          return `${sitePath}/${name}`;
        }

        const { body, type } = await download(url);
        if (name.endsWith(".img")) {
          name = name.replace(/\.img$/, `.${EXTENSIONS[type] ?? "webp"}`);
          file = path.join(IMAGE_DIR, ...name.split("/"));
        }
        await mkdir(path.dirname(file), { recursive: true });
        // Write then rename, so a parallel build worker never sees half a file.
        const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
        await writeFile(tmp, body);
        await rename(tmp, file);
        return `${sitePath}/${name}`;
      })();
      pending.set(url, job);
      job.catch(() => pending.delete(url));
    }
    return job;
  };
}
