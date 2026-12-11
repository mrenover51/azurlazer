import { SeoDocument } from "@/components/seo/seo-document";
import { publishedSeoPages } from "@/lib/seo/registry";
import { getPublishedPage, seoMetadata } from "@/lib/seo/route";

// Seuls les contenus publiés sont pré-générés ; les autres slugs retournent notFound().
export function generateStaticParams() { return publishedSeoPages.filter(page => page.section === "zone-intervention").map(page => ({ slug: page.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return seoMetadata("zone-intervention", (await params).slug); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <SeoDocument page={getPublishedPage("zone-intervention", (await params).slug)} />; }