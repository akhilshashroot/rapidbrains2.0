import { revalidatePath } from "next/cache";
import { refuseWithoutKey } from "@/lib/crm-key";
import { loadGuides } from "@/lib/guides.server";
import { loadPricingPage } from "@/lib/pricing";

type Page = { load: () => Promise<unknown>; revalidate: () => void };

/** Pages whose content comes from the CRM: how to read it, and which pages show it. */
const PAGES = new Map<unknown, Page>([
  ["/pricing", { load: loadPricingPage, revalidate: () => revalidatePath("/pricing") }],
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
]);

/** Called by the CRM backend after an edit: the next visit gets a newly built page. */
export async function POST(request: Request) {
  const refused = refuseWithoutKey(request);
  if (refused) return refused;
  const page = PAGES.get((await request.json().catch(() => null))?.path);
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
