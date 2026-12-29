import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type Page = { title: string; description: string; path: string; type?: "website" | "article" };

/** Title, description, canonical address and sharing details of a page. */
export function pageMetadata({ title, description, path, type = "website" }: Page): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type, url: path, siteName: siteConfig.name, locale: siteConfig.locale },
    twitter: { card: "summary_large_image", title, description },
  };
}
