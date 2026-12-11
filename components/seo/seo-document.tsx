import Link from "next/link";
import { company } from "@/lib/company";
import { PageHero } from "@/components/ui/page-hero";
import { publishedSeoPages, relatedPages, sectionLabels, seoPath, type SeoPage } from "@/lib/seo/registry";
import styles from "./seo.module.css";

export function JsonLd({ value }: { value: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}
export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return <nav className={`shell ${styles.breadcrumbs}`} aria-label="Fil d’Ariane"><ol>{items.map((item, index) => <li key={item.href}>{index === items.length - 1 ? <span aria-current="page">{item.label}</span> : <Link href={item.href}>{item.label}</Link>}</li>)}</ol></nav>;
}
export function PageLinks({ pages = publishedSeoPages.filter(page => page.section === "prestations"), title = "Quel support souhaitez-vous décaper ?" }: { pages?: readonly SeoPage[]; title?: string }) {
  return <section className={`shell ${styles.linksSection}`}><h2>{title}</h2><div className={styles.cards}>{pages.map(page => <article key={seoPath(page)}><h3><Link href={seoPath(page)}>{page.label}</Link></h3><p>{page.description}</p><Link className="text-link" href={seoPath(page)}>Étudier ce projet →</Link></article>)}</div></section>;
}
export function SeoDocument({ page }: { page: SeoPage }) {
  const path = seoPath(page);
  const url = `${company.siteUrl}${path}`;
  const items = [{ label: "Accueil", href: "/" }, { label: sectionLabels[page.section], href: `/${page.section}` }, { label: page.label, href: path }];
  const quote = `/contact?projet=${encodeURIComponent(page.slug)}`;
  const isArticle = page.section === "conseils";
  const graph: object[] = [
    { "@type": "WebSite", "@id": `${company.siteUrl}/#website`, url: company.siteUrl, name: company.name, inLanguage: "fr-FR", publisher: { "@id": `${company.siteUrl}/#organization` } },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description, isPartOf: { "@id": `${company.siteUrl}/#website` }, breadcrumb: { "@id": `${url}#breadcrumb` }, inLanguage: "fr-FR" },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, item: `${company.siteUrl}${item.href}` })) },
  ];
  if (isArticle) graph.push({ "@type": "Article", headline: page.title, description: page.description, mainEntityOfPage: { "@id": `${url}#webpage` }, author: { "@id": `${company.siteUrl}/#organization` }, publisher: { "@id": `${company.siteUrl}/#organization` }, inLanguage: "fr-FR" });
  else graph.push({ "@type": "Service", name: page.title, url, description: page.description, provider: { "@id": `${company.siteUrl}/#organization` }, serviceType: "Décapage laser et aérogommage selon compatibilité", areaServed: page.department ? { "@type": "AdministrativeArea", name: page.label } : company.intervention.departments });
  return <>
    <JsonLd value={{ "@context": "https://schema.org", "@graph": graph }} />
    <PageHero eyebrow={sectionLabels[page.section]} title={page.title} subtitle={page.intro} image={page.image} imageAlt={page.alt}>
      <div className={`button-row ${styles.actions}`}><Link className="primary-button" href={quote}>Demander un devis →</Link><a className="secondary-button" href={`tel:${company.phoneHref}`}>Appeler {company.phone}</a></div>
    </PageHero>
    <Breadcrumbs items={items} />
    <article className={`shell ${styles.document}`}>
      <p className={styles.caption}>{page.alt}. Photographie d’illustration du support, pas un chantier AZUR LASER.</p>
      <div className={styles.articleLayout}><div className={styles.prose}>
        {page.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
        {page.examples && <section><h2>Quelques repères dans le département</h2><p>Distance à vol d’oiseau depuis le centre de Fréjus, et non distance routière. Ces communes ne sont pas des implantations de l’entreprise.</p><div className={styles.tableWrap}><table><caption>Centres de communes — API Découpage administratif</caption><thead><tr><th scope="col">Commune</th><th scope="col">Distance indicative</th></tr></thead><tbody>{page.examples.map(city => <tr key={city.code}><th scope="row">{city.name}</th><td>{city.distanceKm.toLocaleString("fr-FR")} km</td></tr>)}</tbody></table></div><p><a href="https://geo.api.gouv.fr/decoupage-administratif/communes" target="_blank" rel="noreferrer">Source des centres géographiques</a> · <Link href="/zone-intervention">Vérifier une commune sur la carte</Link></p></section>}
        <section><h2>Questions fréquentes</h2>{page.faq.map(faq => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>
        {isArticle && <p className={styles.caption}>Guide édité par AZUR LASER. Les choix techniques nécessitent un examen du support. <a href="https://www.inrs.fr/risques/rayonnements-optiques/rayonnement-laser.html" target="_blank" rel="noreferrer">Information sur les risques laser : INRS</a>.</p>}
      </div><aside className={styles.aside} aria-label="Votre projet"><h2>Faisons le point sur votre support</h2><p>{company.location}</p><p>{company.intervention.radius}. Le déplacement et la méthode restent à confirmer selon le projet.</p><p>Envoyez des vues d’ensemble, des détails et les dimensions par e-mail ou via le formulaire lorsqu’il est disponible.</p><Link className="primary-button" href={quote}>Décrire mon projet</Link><a href={`tel:${company.phoneHref}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><Link href="/realisations">Voir les comparateurs avant / après</Link></aside></div>
    </article>
    <PageLinks pages={relatedPages(page)} title="Des projets complémentaires" />
    <nav className={`shell ${styles.related}`} aria-label="Techniques et secteurs"><Link href="/decapage-laser">Comprendre le décapage laser</Link><Link href="/aerogommage">Comprendre l’aérogommage</Link><Link href="/conseils/laser-ou-aerogommage">Comparer les procédés</Link><Link href="/secteurs">Projets professionnels</Link><Link href="/zone-intervention/var">Interventions dans le Var</Link><Link href="/zone-intervention/alpes-maritimes">Interventions dans les Alpes-Maritimes</Link></nav>
  </>;
}
