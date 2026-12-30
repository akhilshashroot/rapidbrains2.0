import "server-only";
import savedCopy from "@/content/page-meta.json";
import { crmContent } from "@/lib/crm-content";
import { pageMetadata } from "@/lib/page-metadata";

/** Title and description of a page in Google, by path. Edited in the CRM with the "SEO" button of its section. */
type PageMeta = Record<string, { title: string; description: string }>;

const saved: PageMeta = savedCopy;
const content = crmContent<PageMeta>({
  name: "Page SEO",
  path: "/public/rapidbrains/page-meta",
  savedCopy: saved,
  // A page the CRM does not know yet keeps the texts of src/content.
  merge: (pages) => ({ ...saved, ...(pages as PageMeta) }),
});
export const loadPageMeta = content.load;
export const hasPageMeta = (path: string) => Object.hasOwn(saved, path);

/** For generateMetadata of a page in src/content/page-meta.json. */
export async function getPageMeta(path: string, type?: "article") {
  const { title, description } = (await content.get())[path];
  return pageMetadata({ title, description, path, type });
}
