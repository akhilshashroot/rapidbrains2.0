import { API_BASE_URL } from "@/lib/api";
import { asset } from "@/lib/paths";

type Heading = { lead: string; accent: string };
type Item = { title: string; text: string };
type Section<T> = { heading: Heading; items: T[] };

export type KpiIcon = "clock" | "grid" | "shield" | "trend" | "users";

export type CaseStudyCard = {
  slug: string;
  title: string;
  summary: string;
  industry: string;
  topic: string;
  image_url: string;
  image_alt: string;
  published_on: string | null;
  /** The Insights card can have its own heading, or be left out. */
  on_insights: boolean;
  card_title: string;
  metrics: { value: string; label: string }[];
  highlight: { value: string; label: string; note: string };
};

export type CaseStudy = CaseStudyCard & {
  content: {
    lede: string;
    chips: string[];
    facts: { label: string; value: string }[];
    kpis: { icon: KpiIcon; value: string; label: string; note: string }[];
    overview: { heading: Heading; paragraphs: string[] };
    challenge: Section<Item>;
    risks: Section<Item & { tag: string }>;
    solution: Section<Item & { tags: string[] }>;
    vetting: Section<Item>;
    impact: Section<Item> & { quote: string };
    stack: { name: string; tags: string[] }[];
  };
};

const CASE_STUDIES_URL = `${API_BASE_URL}/api/v1/public/rapidbrains/case-studies`;

/** Images uploaded in the CRM are files in /public/assets/case-studies; others are full addresses. */
export function caseStudyImage(url: string) {
  return url.startsWith("/") ? asset(url) : url;
}

/**
 * For an image that failed to load: an upload that is not deployed with the site yet is shown from
 * the copy the API keeps. If that fails too, the image is hidden.
 */
export function showImageCopy(image: HTMLImageElement) {
  const file = image.src.split("/assets/case-studies/")[1];
  if (file) image.src = `${API_BASE_URL}/uploads/case_studies/${file}`;
  else image.style.visibility = "hidden";
}

/** Every published case study, newest first. */
export async function fetchCaseStudies(): Promise<CaseStudyCard[]> {
  const response = await fetch(CASE_STUDIES_URL);
  if (!response.ok) throw new Error(`Case studies: HTTP ${response.status}`);
  return response.json();
}

/** One published case study, or null when there is none with this slug. */
export async function fetchCaseStudy(slug: string): Promise<CaseStudy | null> {
  const response = await fetch(`${CASE_STUDIES_URL}/${encodeURIComponent(slug)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Case study: HTTP ${response.status}`);
  return response.json();
}
