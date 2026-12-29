import { API_BASE_URL } from "@/lib/api";

/** A whitepaper. Its file is only sent by email; `available` is false while there is none yet. */
export type Whitepaper = {
  id: number;
  title: string;
  description: string;
  category: string;
  pages: number | null;
  highlights: string[];
  available: boolean;
};

const WHITEPAPERS_URL = `${API_BASE_URL}/api/v1/public/rapidbrains/whitepapers`;

/** Published whitepapers, newest first. */
export async function fetchWhitepapers(): Promise<Whitepaper[]> {
  const response = await fetch(WHITEPAPERS_URL);
  if (!response.ok) throw new Error(`Whitepapers: HTTP ${response.status}`);
  return response.json();
}

/**
 * Asks for a whitepaper by email. `already_sent`: the same person asked within the last hour.
 * Throws an error with a message for the visitor.
 */
export async function requestWhitepaper(
  id: string,
  name: string,
  email: string,
): Promise<"sent" | "already_sent"> {
  let detail: unknown;
  try {
    const response = await fetch(`${WHITEPAPERS_URL}/${encodeURIComponent(id)}/request`, {
      method: "POST",
      body: new URLSearchParams({ name, email }),
    });
    const answer = await response.json();
    if (response.ok) return answer.status;
    detail = answer.detail;
  } catch (error) {
    console.error(error);
  }
  throw new Error(
    typeof detail === "string" ? detail : "We couldn’t send your request. Please try again.",
  );
}
