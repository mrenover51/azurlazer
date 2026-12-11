import Link from "next/link";
import { Brand } from "../brand";
import { company } from "@/lib/company";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Décapage laser et aérogommage pour retirer rouille, peinture, vernis et salissures. Une solution adaptée à chaque support.</p>
        </div>
        <FooterColumn title="Nos services" links={[["Décapage laser", "/decapage-laser"], ["Aérogommage", "/aerogommage"], ["Professionnels", "/professionnels"], ["Réalisations", "/realisations"]]} />
        <FooterColumn title="Navigation" links={[["Accueil", "/"], ["Zone d’intervention", "/zone-intervention"], ["Contact / Devis", "/contact"]]} />
        <FooterColumn title="Informations" links={[["Mentions légales", "/mentions-legales"], ["Politique de confidentialité", "/politique-confidentialite"]]} />
        <div className="footer-column">
          <h2>Contact</h2>
          <a href={`tel:${company.phoneHref}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><p>{company.location}</p><p>{company.intervention.radius}</p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span className="footer-copyright">
          © {new Date().getFullYear()} AZUR LASER <span aria-hidden="true">·</span> Site réalisé par{" "}
          <a href="https://mrdstudio.fr" target="_blank" rel="noopener noreferrer">mrdstudio.fr</a>
        </span>
        <span>Décapage laser &amp; aérogommage</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: readonly (readonly [string, string])[] }) {
  return <div className="footer-column"><h2>{title}</h2>{links.map(([label, href]) => <Link href={href} prefetch={href === "/mentions-legales" ? false : undefined} key={href}>{label}</Link>)}</div>;
}
