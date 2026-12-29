import { revalidatePath } from "next/cache";
import { refuseWithoutKey } from "@/lib/crm-key";
import { loadPricingPage } from "@/lib/pricing";

/** Pages whose content comes from the CRM, and how to read it. */
const PAGES = new Map<unknown, () => Promise<unknown>>([["/pricing", loadPricingPage]]);

/** Called by the CRM backend after an edit: the next visit gets a newly built page. */
export async function POST(request: Request) {
  const refused = refuseWithoutKey(request);
  if (refused) return refused;
  const path = (await request.json().catch(() => null))?.path;
  const load = PAGES.get(path);
  if (!load) return Response.json({ error: "Unknown page" }, { status: 400 });
  // Read first: the current page is only dropped when there is new content to build from.
  try {
    await load();
  } catch (error) {
    console.error(error);
    return Response.json({ error: "The content could not be read" }, { status: 502 });
  }
  revalidatePath(path);
  return new Response(null, { status: 204 });
}
