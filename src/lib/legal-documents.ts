import "server-only";
import savedCopy from "@/content/legal-documents.json";
import { crmContent } from "@/lib/crm-content";

export type LegalBlock =
  | { type: "text"; text: string }
  | { type: "subheading"; text: string }
  /** An item that starts with "- " is a sub-point of the one above it. */
  | { type: "list"; items: string[] };

export type LegalDocumentContent = {
  title: string;
  intro: string;
  /** Text above the first section. */
  opening: string;
  sections: { title: string; blocks: LegalBlock[] }[];
};

/** The legal documents as edited in the CRM (RapidBrains, Trust & Compliance), by address without slashes. */
type LegalDocuments = Record<string, LegalDocumentContent>;

const saved = savedCopy as LegalDocuments;
const content = crmContent<LegalDocuments>({
  name: "Legal documents",
  path: "/public/rapidbrains/pages/trust-compliance",
  savedCopy: saved,
  merge: (documents) => ({ ...saved, ...(documents as LegalDocuments) }),
});
export const loadLegalDocuments = content.load;
export const getLegalDocuments = content.get;
