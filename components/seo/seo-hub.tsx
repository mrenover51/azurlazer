import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Breadcrumbs, JsonLd, PageLinks } from "./seo-document";
import { company } from "@/lib/company";
import { publishedSeoPages } from "@/lib/seo/registry";
import styles from "./seo.module.css";

const headings = {
  prestations: { title: "Décapage et nettoyage : votre support", intro: "Vous connaissez le problème, mais pas forcément le procédé. Retrouvez les points à vérifier pour retirer peinture, vernis ou corrosion sur votre support, puis demandez une étude adaptée." },
  conseils: { title: "Conseils pour préparer votre décapage", intro: "Comprendre les procédés et les limites d’une remise à nu aide à préparer un devis utile. Ces repères ne remplacent pas l’examen du support ni une intervention professionnelle." },
  secteurs: { title: "Choisir les supports à traiter par métier", intro: "Garages, artisans et professionnels du bâtiment ou du nautisme : décrivez la pièce, le matériau, le revêtement et les zones à préserver. Nous étudions un besoin ponctuel ou récurrent, selon les surfaces réellement accessibles." },
};
export function SeoHub({ section }: { section: keyof typeof headings }) {
  const content = headings[section];
  const url = `${company.siteUrl}/${section}`;
  const items = [{ label: "Accueil", href: "/" }, { label: content.title, href: `/${section}` }];
  const selected = section === "secteurs" ? publishedSeoPages.filter(page => ["nettoyage-pieces-mecaniques", "decapage-helices-bateau", "decapage-portails"].includes(page.slug)) : publishedSeoPages.filter(page => page.section === section);
  return <>
    <JsonLd value={{ "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", "@id": `${url}#webpage`, url, name: content.title, description: content.intro, inLanguage: "fr-FR" }, { "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, item: `${company.siteUrl}${item.href}` })) }] }} />
    <PageHero eyebrow={section === "conseils" ? "Comprendre avant de choisir" : "Laser et aérogommage"} title={content.title} subtitle={content.intro} image="/images/aerogommage/iron-gate.webp"><Link className="primary-button" href="/contact">Demander conseil →</Link></PageHero>
    <Breadcrumbs items={items} />
    {section === "secteurs" && <article className={`shell ${styles.document}`}><div className={styles.prose}>
      <section><h2>Automobile et mécanique : délimiter le traitement</h2><p>Une demande peut porter sur des pièces métalliques accessibles, après identification des surfaces fonctionnelles, traitements et tolérances. Le nettoyage ne remplace ni le démontage, ni la réparation, ni les contrôles du mécanicien. Indiquez le nombre de pièces et les exigences pour une série.</p></section>
      <section><h2>Nautisme : préparer la pièce avec le chantier</h2><p>Pour une hélice ou un élément métallique de bateau, l’alliage, les revêtements et l’état de démontage sont essentiels. La prestation présentée n’est pas un équilibrage, un carénage ou une intervention à flot ; toute application sortant de ce périmètre nécessite une confirmation.</p></section>
      <section><h2>Ferronnerie et bâtiment : coordonner la suite</h2><p>Portails, grilles et supports de rénovation peuvent être étudiés en prévoyant la protection des abords et les étapes après décapage. Réparation, peinture et finitions doivent être définies séparément. Les bois, les pierres et leurs joints nécessitent leur propre examen.</p></section>
      <section><h2>Industrie et patrimoine : qualifier les exigences</h2><p>Pour une pièce de production, un outillage ou un élément ancien, fournissez les matériaux, les zones à préserver et les critères de contrôle. Les moules, soudures, machines complètes et ouvrages protégés ne sont pas assimilés automatiquement aux applications présentées : la compétence nécessaire et la faisabilité sont à confirmer avant engagement.</p></section>
    </div></article>}
    <PageLinks pages={selected} title={section === "conseils" ? "Choisir la bonne approche" : "Explorez votre projet"} />
    <nav className={`shell ${styles.related}`} aria-label="Pour aller plus loin"><Link href="/decapage-laser">Décapage laser</Link><Link href="/aerogommage">Aérogommage</Link><Link href="/prestations">Tous les supports</Link><Link href="/professionnels">Notre accompagnement professionnel</Link><Link href="/realisations">Avant / Après</Link><Link href="/zone-intervention">Zone et distances</Link><a href={`tel:${company.phoneHref}`}>Appeler {company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a></nav>
  </>;
}
