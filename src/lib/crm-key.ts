import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

const digest = (value: string) => createHash("sha256").update(value).digest();

/** The answer to a request that is not from the CRM backend, or null when its key is right. */
export function refuseWithoutKey(request: Request) {
  const key = process.env.RAPIDBRAINS_MEDIA_KEY;
  if (!key) return Response.json({ error: "RAPIDBRAINS_MEDIA_KEY is not set on the website" }, { status: 503 });
  const given = request.headers.get("authorization") ?? "";
  if (timingSafeEqual(digest(given), digest(`Bearer ${key}`))) return null;
  return Response.json({ error: "Wrong key" }, { status: 401 });
}
