import { API_BASE_URL } from "@/lib/api";
import { asset } from "@/lib/paths";

export type MediaKind = "podcast" | "video";

/** A podcast episode or a video. With no `media_url` it is announced but cannot be played yet. */
export type Media = {
  id: number;
  title: string;
  description: string;
  number: number | null;
  guest: string;
  category: string;
  /** 18:23 or 1:02:03; may be empty. */
  duration: string;
  media_url: string;
  /** Player address of a YouTube or Vimeo video, otherwise empty. */
  embed_url: string;
  image_url: string;
};

/** Uploads are served by the API, files under /assets by this site; others are full addresses. */
function fullUrl(url: string) {
  if (url.startsWith("/uploads/")) return API_BASE_URL + url;
  return url.startsWith("/") ? asset(url) : url;
}

/**
 * For a cover image that failed to load: an upload that is not deployed with the site yet is shown
 * from the copy the API keeps. If that fails too, the image is removed.
 */
export function showCoverCopy(image: HTMLImageElement) {
  const file = image.src.split("/assets/insights-media/")[1];
  if (file) image.src = `${API_BASE_URL}/uploads/rapidbrains_media/${file}`;
  else image.remove();
}

/** Published episodes (latest first) or videos (newest first). */
export async function fetchMedia(kind: MediaKind): Promise<Media[]> {
  const response = await fetch(`${API_BASE_URL}/api/v1/public/rapidbrains/media?kind=${kind}`);
  if (!response.ok) throw new Error(`Media: HTTP ${response.status}`);
  const items: Media[] = await response.json();
  return items.map((item) => ({
    ...item,
    media_url: fullUrl(item.media_url),
    image_url: fullUrl(item.image_url),
  }));
}
