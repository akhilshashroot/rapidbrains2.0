import { createReadStream } from "node:fs";
import { mkdir, open, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { refuseWithoutKey } from "@/lib/crm-key";

/**
 * Images, audio, video and PDFs uploaded in the CRM, saved in this site's public/assets/<folder>.
 *
 * PUT and DELETE are called by the CRM backend with the key in RAPIDBRAINS_MEDIA_KEY. GET serves
 * /assets/<folder>/<file> (see the rewrites in next.config.ts), because `next start` only serves
 * files that were in public when the site was built.
 *
 * Needs a Node server: the static export leaves this route out (pageExtensions in next.config.ts).
 */
const FOLDERS = new Set(["insights-media", "case-studies", "whitepapers"]);
const UPLOADED_NAME = /^[0-9a-f]{32}\.(webp|mp3|m4a|wav|ogg|mp4|webm|pdf)$/;
const TYPES: Record<string, string> = {
  webp: "image/webp",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  wav: "audio/wav",
  ogg: "audio/ogg",
  mp4: "video/mp4",
  webm: "video/webm",
  pdf: "application/pdf",
};
const MAX_BYTES = Number(process.env.RAPIDBRAINS_MEDIA_MAX_MB || 300) * 1024 * 1024;

type Context = { params: Promise<{ folder: string; file: string }> };

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** The file on disk, or null for a name the CRM would not have given. */
async function locate({ params }: Context) {
  const { folder, file } = await params;
  if (!FOLDERS.has(folder) || !UPLOADED_NAME.test(file)) return null;
  return path.join(/*turbopackIgnore: true*/ process.cwd(), "public", "assets", folder, file);
}

export async function PUT(request: Request, context: Context) {
  const refused = refuseWithoutKey(request);
  if (refused) return refused;
  const target = await locate(context);
  if (!target) return fail(400, "Unknown folder or file name");
  const tooLarge = () => fail(413, "The file is too large");
  const length = Number(request.headers.get("content-length") ?? NaN);
  if (length > MAX_BYTES) return tooLarge();
  if (!request.body) return fail(400, "The file is empty");

  await mkdir(path.dirname(target), { recursive: true });
  // Written next to the target and renamed when complete, so half a file is never served.
  const part = `${target}.${process.pid}-${Date.now()}.part`;
  const out = await open(part, "wx");
  let size = 0;
  try {
    for await (const chunk of request.body as unknown as AsyncIterable<Uint8Array>) {
      size += chunk.byteLength;
      if (size > MAX_BYTES) return tooLarge();
      for (let written = 0; written < chunk.byteLength; ) {
        written += (await out.write(chunk, written)).bytesWritten;
      }
    }
    if (!size || (Number.isFinite(length) && size !== length)) {
      return fail(400, "The file did not arrive complete");
    }
    await out.close();
    await rename(part, target);
  } finally {
    await out.close().catch(() => {});
    await rm(part, { force: true });
  }
  return Response.json({ size }, { status: 201 });
}

export async function DELETE(request: Request, context: Context) {
  const refused = refuseWithoutKey(request);
  if (refused) return refused;
  const target = await locate(context);
  if (!target) return fail(400, "Unknown folder or file name");
  await rm(target, { force: true });
  return new Response(null, { status: 204 });
}

export async function GET(request: Request, context: Context) {
  const target = await locate(context);
  const info = target && (await stat(/*turbopackIgnore: true*/ target).catch(() => null));
  if (!target || !info) return new Response("Not found", { status: 404 });

  const headers = new Headers({
    "Content-Type": TYPES[path.extname(target).slice(1)],
    "Accept-Ranges": "bytes",
    // The name is unique to the upload, so the file behind it never changes.
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  });
  let start = 0;
  let end = info.size - 1;
  // Players ask for parts of the file, to seek and to start before it is all loaded.
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  const partial = range && (range[1] || range[2]);
  if (partial) {
    if (range[1]) {
      start = Number(range[1]);
      if (range[2]) end = Math.min(end, Number(range[2]));
    } else {
      start = Math.max(0, info.size - Number(range[2]));
    }
    if (start > end) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${info.size}` } });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${info.size}`);
  }
  headers.set("Content-Length", String(end - start + 1));
  const body = Readable.toWeb(createReadStream(/*turbopackIgnore: true*/ target, { start, end })) as ReadableStream;
  return new Response(body, { status: partial ? 206 : 200, headers });
}
