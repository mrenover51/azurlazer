import type { Metadata } from "next";
import { company } from "./company";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const absoluteUrl = company.siteUrl ? new URL(path, company.siteUrl).toString() : undefined;
  return {
    title,
    description,
    robots: { index: true, follow: true },
    twitter: {
      card: "summary_large_image", title, description,
      images: [new URL(company.logo, company.siteUrl).toString()],
    },
    alternates: absoluteUrl ? { canonical: absoluteUrl } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "fr_FR",
      siteName: company.name,
      url: absoluteUrl,
      images: [{ url: new URL(company.logo, company.siteUrl).toString(), alt: "AZUR LASER — Décapage laser et aérogommage" }],
    },
  };
}
