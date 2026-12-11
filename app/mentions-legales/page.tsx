import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { administration as admin, company } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata("Mentions légales", "Informations légales du site AZUR LASER.", "/mentions-legales"),
  robots: { index: false, follow: true },
};

export default function LegalPage() {
  return <><PageHero eyebrow="Informations" title="Mentions légales" subtitle="Informations relatives à l’édition et à l’utilisation du site." />
    <article className="shell legal-content">
      <Legal title="Éditeur du site">
        <p>Site officiel : <a href={company.siteUrl}>{company.siteUrl}</a></p>
        <p>Dénomination sociale et nom commercial : {admin.legalName}<br />Forme juridique : {admin.legalForm}<br />Capital social : {admin.capital}<br />Siège social : {admin.address}<br />SIREN : {admin.siren}<br />SIRET : {admin.siret}<br />Immatriculation au Registre national des entreprises : {admin.rneDate}<br />Début d’activité : {admin.activityStart}<br />Code APE / NAF : {admin.ape}<br />Code APRM : {admin.aprm}<br />Gérant : {admin.manager}<br />Téléphone : <a href={`tel:${company.phoneHref}`}>{company.phone}</a><br />E-mail : <a href={`mailto:${company.email}`}>{company.email}</a></p>
        <p>{admin.activities}</p>
        <p>Le siège social est une adresse administrative et n’est pas présenté comme un lieu d’accueil du public.</p>
        <p>Le SIRET est reproduit exactement d’après les informations de l’attestation INPI communiquées par l’entreprise. La vérification administrative auprès du registre reste à effectuer ; un contrôle mathématique ne prouve pas l’immatriculation. Le greffe, l’immatriculation au RCS, le numéro de TVA intracommunautaire et le régime de TVA restent à confirmer.</p>
      </Legal>
      <Legal title="Direction de la publication"><p>{admin.publicationDirector}, sous réserve de confirmation.</p></Legal>
      <Legal title="Hébergement"><p>L’hébergeur effectif reste à confirmer avant publication définitive. Sa raison sociale, son adresse, son numéro de téléphone et son site internet doivent être renseignés après vérification du contrat d’hébergement. Le prestataire d’enregistrement du nom de domaine ne désigne pas nécessairement l’hébergeur du site.</p></Legal>
      <Legal title="Propriété intellectuelle"><p>Les textes, photographies, logos, éléments graphiques et autres contenus sont protégés par les droits de leurs auteurs ou titulaires respectifs. Les contenus de tiers et de banques d’images demeurent soumis à leurs licences et aux crédits indiqués. AZUR LASER ne revendique pas leur propriété exclusive. Toute réutilisation doit respecter ces droits, les licences applicables et les exceptions prévues par la loi.</p></Legal>
      <Legal title="Responsabilité"><p>Le site présente des prestations de décapage et de nettoyage. La faisabilité, le choix du procédé et le résultat dépendent notamment du support, de son état, des revêtements et des conditions d’accès. Une étude ou un essai peut être nécessaire ; les engagements sont précisés dans le devis accepté. L’entreprise veille à l’exactitude des informations et peut les actualiser. Ces indications ne limitent pas les droits légaux du client ni la responsabilité prévue par le droit applicable.</p></Legal>
      <Legal title="Liens hypertextes"><p>Les liens externes renvoient notamment vers des sources, crédits photographiques et services cartographiques. Leurs contenus et conditions peuvent évoluer et relèvent de leurs éditeurs respectifs. Signalez un lien défectueux à notre adresse de contact.</p></Legal>
      <Legal title="Données personnelles"><p>Consultez notre <Link href="/politique-confidentialite">politique de confidentialité</Link> pour connaître les traitements de données, les services techniques et vos droits.</p></Legal>
      <section id="mediation"><h2>Médiation de la consommation</h2><p>Après une réclamation écrite préalable à AZUR LASER restée sans solution, un consommateur peut recourir gratuitement au médiateur de la consommation dont relève l’entreprise, dans les conditions légales. Le médiateur conventionné, son adresse et son site internet restent à obtenir et à renseigner avant publication définitive. Aucune affiliation à un organisme n’est affirmée à ce stade. Réclamation : <a href={`mailto:${company.email}`}>{company.email}</a>.</p></section>
    </article></>;
}
function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}
