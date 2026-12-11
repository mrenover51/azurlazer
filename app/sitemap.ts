import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { publishedSeoPages, seoPath } from "@/lib/seo/registry";

const paths = ["", "/decapage-laser", "/aerogommage", "/professionnels", "/realisations", "/zone-intervention", "/contact", "/politique-confidentialite", "/prestations", "/secteurs", "/conseils"];
export default function sitemap(): MetadataRoute.Sitemap {
  return [...paths, ...publishedSeoPages.map(seoPath)].map(path => ({ url: `${company.siteUrl}${path}` }));
}
