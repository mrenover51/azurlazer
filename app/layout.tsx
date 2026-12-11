import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/layout/footer";
import { company } from "@/lib/company";
import { ConsentManager } from "@/components/analytics/consent-manager";
import { publishedSeoPages, seoPath } from "@/lib/seo/registry";
import "./globals.css";
import "./site.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  verification: {
    other: { "msvalidate.01": "D1A4AFE2A4241E549639D15306AD1DEF" },
  },
  title: { default: "AZUR LASER | Décapage laser et aérogommage", template: "%s | AZUR LASER" },
  description: "Décapage laser et aérogommage à Fréjus et dans le Var pour retirer rouille, peinture, vernis et salissures sur métal, bois, pierre et brique.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const allowedPaths = ["/", "/decapage-laser", "/aerogommage", "/professionnels", "/realisations", "/prestations", "/secteurs", "/conseils", "/politique-confidentialite", "/politique-cookies", ...publishedSeoPages.map(seoPath)];
  const schema = {
    "@context": "https://schema.org", "@type": "Organization", "@id": `${company.siteUrl}/#organization`,
    name: company.name, url: company.siteUrl, logo: new URL(company.logo, company.siteUrl).toString(),
    telephone: company.phoneHref, email: company.email,
    description: "Décapage laser et aérogommage sur site, à proximité de Fréjus, dans le Var et les Alpes-Maritimes.",
    areaServed: [...company.intervention.departments, ...company.intervention.mainCities],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Prestations de décapage", itemListElement: company.services.map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, provider: { "@id": `${company.siteUrl}/#organization` } } })) },
  };
  return <html lang="fr" data-clarity-mask="true" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /><Header /><main>{children}</main><Footer /><ConsentManager origin={company.siteUrl} allowedPaths={allowedPaths} /><noscript>L’analyse Microsoft Clarity est désactivée sans JavaScript.</noscript></body></html>;
}
