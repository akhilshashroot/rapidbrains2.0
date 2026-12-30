import { revalidatePath } from "next/cache";
import { LEGAL_DOCUMENTS } from "@/constants/legal";
import { refuseWithoutKey } from "@/lib/crm-key";
import { loadGuides } from "@/lib/guides.server";
import { loadKnowledgeBase } from "@/lib/knowledge-base.server";
import { loadLegalDocuments } from "@/lib/legal-documents";
import { hasPageMeta, loadPageMeta } from "@/lib/page-meta.server";
import { loadPricingPage } from "@/lib/pricing";

type Page = { load: () => Promise<unknown>; revalidate: () => void };

/** The text of a document, or its title and description. Each document also lists the titles of the others. */
const LEGAL_PAGE: Page = {
  load: () => Promise.all([loadLegalDocuments(), loadPageMeta()]),
  revalidate: () => LEGAL_DOCUMENTS.forEach(({ path }) => revalidatePath(path.slice(0, -1))),
};

/** Pages whose content comes from the CRM: how to read it, and which pages show it. */
const PAGES = new Map<unknown, Page>([
  ["/pricing", { load: loadPricingPage, revalidate: () => revalidatePath("/pricing") }],
  [
    "/knowledge-base",
    {
      load: loadKnowledgeBase,
      revalidate: () => {
        revalidatePath("/knowledge-base");
        revalidatePath("/knowledge-base/[slug]", "page");
      },
    },
  ],
  [
    "/guides",
    {
      load: loadGuides,
      revalidate: () => {
        revalidatePath("/guides");
        revalidatePath("/guides/[slug]", "page");
      },
    },
  ],
  ...LEGAL_DOCUMENTS.map(({ path }): [string, Page] => [path.slice(0, -1), LEGAL_PAGE]),
]);

/** Pages of which only the title and description come from the CRM. */
function metaPage(path: unknown): Page | undefined {
  if (typeof path !== "string" || !hasPageMeta(`${path}/`)) return undefined;
  return { load: loadPageMeta, revalidate: () => revalidatePath(path) };
}

/** Called by the CRM backend after an edit: the next visit gets a newly built page. */
export async function POST(request: Request) {
  const refused = refuseWithoutKey(request);
  if (refused) return refused;
  const path = (await request.json().catch(() => null))?.path;
  const page = PAGES.get(path) ?? metaPage(path);
  if (!page) return Response.json({ error: "Unknown page" }, { status: 400 });
  // Read first: the current pages are only dropped when there is new content to build from.
  try {
    await page.load();
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The content could not be read" }, { status: 502 });
  }
  page.revalidate();
  return new Response(null, { status: 204 });
}
