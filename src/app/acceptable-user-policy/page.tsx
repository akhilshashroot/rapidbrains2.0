import LegalDocument from "@/components/sections/legal/legal-document";
import { getPageMeta } from "@/lib/page-meta.server";

const PATH = "/acceptable-user-policy/";

// Rebuilt at once after an edit in the CRM (src/app/api/refresh), and every 5 minutes in case that call is missed.
export const revalidate = 300;

export const generateMetadata = () => getPageMeta(PATH);

export default function AcceptableUserPolicyPage() {
  return <LegalDocument path={PATH} />;
}
