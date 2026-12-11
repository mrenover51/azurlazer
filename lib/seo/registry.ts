import "server-only";
import records from "./pages.json";

export type SeoSection = "prestations" | "secteurs" | "conseils" | "zone-intervention";
export type SeoPage = {
  section: string; slug: string; status: string; phase: number; label: string; title: string; description: string;
  intro: string; image?: string; alt?: string;
  sections: { title: string; text: string }[]; faq: { question: string; answer: string }[];
  related: string[]; support: string; technique: string; department?: string;
  examples?: { name: string; code: string; distanceKm: number }[];
};
export const seoPages: readonly SeoPage[] = records;
export const publishedSeoPages = seoPages.filter(page => page.status === "published");
export const sectionLabels: Record<string, string> = { prestations: "Prestations par support", secteurs: "Secteurs professionnels", conseils: "Conseils", "zone-intervention": "Zone d’intervention" };
export function seoPath(page: Pick<SeoPage, "section" | "slug">) { return `/${page.section}/${page.slug}`; }
export function findSeoPage(section: string, slug: string) { return publishedSeoPages.find(page => page.section === section && page.slug === slug); }
export function relatedPages(page: SeoPage) { return publishedSeoPages.filter(other => other.section === "prestations" && page.related.includes(other.slug)); }
