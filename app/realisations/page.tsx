import { PageLinks } from "@/components/seo/seo-document";
import { publishedSeoPages } from "@/lib/seo/registry";
import { GlobalCta } from "@/components/layout/global-cta";
import { RealizationsGallery } from "@/components/realizations/realizations-gallery";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Nos réalisations Avant / Après", "Découvrez six réalisations AZUR LASER sur pièces mécaniques, métal et pierre grâce à nos comparateurs Avant / Après interactifs.", "/realisations");
export default function RealisationsPage() { return <>
  <PageHero eyebrow="AZUR LASER · Avant / Après" title="NOS RÉALISATIONS" subtitle="Découvrez les résultats de nos interventions grâce à nos comparateurs Avant / Après. Faites glisser le curseur pour voir la différence." />
  <section className="content-section comparison-section" aria-label="Galerie des réalisations Avant / Après"><div className="shell"><RealizationsGallery premium /></div></section>
  <GlobalCta />
  <PageLinks pages={publishedSeoPages.filter(page => ["nettoyage-pieces-mecaniques","decapage-helices-bateau","nettoyage-pierre"].includes(page.slug))} title="Explorez les projets par support" />
</>; }
