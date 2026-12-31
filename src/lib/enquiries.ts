import { API_BASE_URL } from "@/lib/api";
import { getRecaptchaToken } from "@/lib/recaptcha";

const ENQUIRIES_URL = `${API_BASE_URL}/api/v1/public/rapidbrains/enquiries`;

/**
 * Checks that the visitor is a person and sends a form to the CRM. `onSending` is called once the
 * check has passed. Throws an error with a message for the visitor; stays unanswered when the visitor
 * closes Google's challenge, so only block the form from `onSending` on.
 */
export async function sendEnquiry(
  form: "contact" | "connect" | "talent" | "callback" | "newsletter" | "meeting",
  fields: Record<string, string>,
  onSending: () => void,
): Promise<void> {
  const token = await getRecaptchaToken();
  onSending();

  let detail: unknown;
  try {
    const response = await fetch(`${ENQUIRIES_URL}/${form}`, {
      method: "POST",
      body: new URLSearchParams({ ...fields, "g-recaptcha-response": token }),
    });
    if (response.ok) return;
    detail = (await response.json()).detail;
  } catch (error) {
    console.error(error);
  }
  throw new Error(
    typeof detail === "string" ? detail : "We couldn’t send your message. Please try again.",
  );
}

/** The visitor's time zone, from the IP address, and the free times in minutes since 1970 (UTC). */
export async function fetchMeetingOptions(): Promise<{ timezone: string; slots: number[] }> {
  const response = await fetch(`${ENQUIRIES_URL}/meeting`);
  if (!response.ok) throw new Error(`Meeting times: HTTP ${response.status}`);
  return response.json();
}
