import { API_BASE_URL } from "@/lib/api";

export type FaqCategory = {
  category: string;
  items: { question: string; answer: string }[];
};

/** Published FAQs by category, in the order set in the CRM. */
export async function fetchFaqs(): Promise<FaqCategory[]> {
  const response = await fetch(`${API_BASE_URL}/api/v1/public/rapidbrains/faqs`);
  if (!response.ok) throw new Error(`FAQs: HTTP ${response.status}`);
  return response.json();
}
