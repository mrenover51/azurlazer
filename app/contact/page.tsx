import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";
import { contactEmailConfigured } from "@/lib/contact-mail";
import { publishedSeoPages } from "@/lib/seo/registry";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata("Contact et demande de devis", "Contactez AZUR LASER à proximité de Fréjus pour votre projet de décapage laser ou d’aérogommage dans le Var et les Alpes-Maritimes.", "/contact");
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ projet?: string }> }) {
  const { projet } = await searchParams;
  const page = typeof projet === "string" ? publishedSeoPages.find(item => item.slug === projet) : undefined;
  const initial = page ? { support: page.support, service: page.technique === "Aérogommage" ? "Aérogommage" : "Je ne sais pas / conseillez-moi", description: `Projet : ${page.label}.\nSupport et revêtement à préciser :\nDimensions :\nLocalisation :\nRésultat souhaité :` } : undefined;
  return <><PageHero eyebrow="Contact / Devis" title="Parlez-nous de votre projet" subtitle="Vous ne savez pas quelle technique choisir ? Décrivez-nous votre support et votre projet : nous vous conseillerons." />
    <section className="content-section"><div className="shell contact-layout">
      <div className="contact-aside"><span className="contact-number">01</span><h2>Une demande simple</h2><p>Indiquez le support, ce que vous souhaitez retirer et la localisation du projet. Quelques photos d’ensemble et de détail nous aideront à vous conseiller.</p>
        <div className="contact-detail"><small>Téléphone</small><strong><a href={`tel:${company.phoneHref}`}>{company.phone}</a></strong></div>
        <div className="contact-detail"><small>E-mail</small><strong><a href={`mailto:${company.email}`}>{company.email}</a></strong></div>
        <div className="contact-detail"><small>Localisation</small><strong>{company.location}</strong></div>
        <div className="contact-detail"><small>Zone d’intervention</small><strong>{company.intervention.radius}</strong><p>Var et Alpes-Maritimes : Fréjus, Saint-Raphaël, Puget-sur-Argens, Sainte-Maxime, Saint-Tropez, Draguignan, Cannes et Antibes, selon le projet.</p></div>
        <p>Les interventions sur rendez-vous et directement chez les clients sont à confirmer lors de votre demande.</p>
      </div>
      <ContactForm key={page?.slug ?? "general"} initial={initial} available={contactEmailConfigured()} phone={company.phone} phoneHref={company.phoneHref} email={company.email} />
    </div></section></>;
}
