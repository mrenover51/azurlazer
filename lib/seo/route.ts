import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { findSeoPage, seoPath } from "./registry";

export function getPublishedPage(section: string, slug: string) {
  const page = findSeoPage(section, slug);
  if (!page) notFound();
  return page;
}
export function seoMetadata(section: string, slug: string) {
  const page = getPublishedPage(section, slug);
  const metadata = pageMetadata(page.title, page.description, seoPath(page));
  if (page.image) {
    metadata.openGraph = { ...metadata.openGraph, images: [{ url: page.image, alt: page.alt }] };
    metadata.twitter = { card: "summary_large_image", title: page.title, description: page.description, images: [page.image] };
  }
  if (section === "conseils") metadata.openGraph = { ...metadata.openGraph, type: "article" };
  return metadata;
}
