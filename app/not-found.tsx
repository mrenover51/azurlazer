import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";

export default function NotFound() {
  return <PageHero eyebrow="Page introuvable · 404" title="Cette page n’est pas disponible" subtitle="Retrouvez les prestations publiées ou décrivez-nous votre projet pour être conseillé.">
    <div className="button-row"><Link className="primary-button" href="/prestations">Voir les prestations</Link><Link className="secondary-button" href="/contact">Contacter AZUR LASER</Link></div>
  </PageHero>;
}
