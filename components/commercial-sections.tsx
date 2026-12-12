import Link from "next/link";
import { SectionTitle } from "./ui/section-title";
import styles from "./technology-comparison.module.css";
import { LaserAnimatedBackground } from "./laser-animated-background";

export function OnSiteSection() {
  return <section className="content-section onsite-section"><div className="shell onsite-panel">
    <div><SectionTitle eyebrow="Mobilité" title="Intervention directement sur site" intro="Votre pièce ou votre équipement ne peut pas être déplacé ?" /><p className="onsite-lead">Nous venons à vous.</p><p>Notre matériel nous permet d’intervenir directement dans vos locaux, sur vos chantiers ou chez vous, lorsque les conditions d’intervention le permettent.</p></div>
    <div className="onsite-advantage"><span>Un véritable avantage pour les professionnels</span><p>Le client n’a pas nécessairement besoin de :</p><ul><li>démonter entièrement son équipement</li><li>transporter une pièce lourde</li><li>organiser un transport spécifique</li><li>immobiliser son activité plus longtemps que nécessaire</li></ul><p>Nous étudions le chantier et déterminons la méthode d’intervention la plus adaptée.</p><div className="button-row"><Link className="primary-button" href="/contact">Demander un devis →</Link><Link className="secondary-button" href="/realisations">Voir nos réalisations</Link></div></div>
  </div></section>;
}

export function DemoSection() {
  return <section className="demo-section"><div className="shell demo-inner"><div><p className="section-eyebrow"><span />Vous doutez encore ?</p><h2>Nous venons vous faire une démonstration.</h2><p>Vous souhaitez voir le résultat avant de vous lancer ? Nous pouvons étudier votre pièce et, selon le projet, proposer une démonstration sur site.</p></div><Link className="primary-button" href="/contact?demande=demonstration">Demander une démonstration →</Link></div></section>;
}

const comparisons = [
  ["Bois et meubles", "conditional", "adapted"],
  ["Volets en bois", "conditional", "strong"],
  ["Portes et escaliers", "conditional", "adapted"],
  ["Métal et acier", "strong", "strong"],
  ["Portails et ferronneries", "adapted", "strong"],
  ["Retrait de rouille", "strong", "strong"],
  ["Radiateurs en fonte", "adapted", "strong"],
  ["Pierre et brique", "conditional", "conditional"],
  ["Pièces mécaniques", "adapted", "conditional"],
  ["Pièces nautiques", "conditional", "conditional"],
  ["Surfaces délicates", "conditional", "conditional"],
  ["Grandes surfaces", "conditional", "adapted"],
] as const;

const suitability = {
  strong: { label: "Très adapté", icon: "double" },
  adapted: { label: "Adapté", icon: "check" },
  conditional: { label: "Selon le support", icon: "adjust" },
} as const;

function Suitability({ level }: { level: keyof typeof suitability }) {
  const { label, icon } = suitability[level];
  return <span className={`${styles.rating} ${styles[level]}`}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {icon === "adjust" ? <><circle cx="12" cy="12" r="9" /><path d="M12 7v6m0 4h.01" /></> : <><path d="m4 12 4 4L18 6" />{icon === "double" && <path d="m12 16 8-8" />}</>}
    </svg><span>{label}</span>
  </span>;
}

export function TechnologyChooser() {
  return <LaserAnimatedBackground className={`content-section ${styles.section}`}><div className="shell">
    <SectionTitle eyebrow="Bien choisir" title="Quelle technique pour votre projet ?" />
    <div className={styles.frame}>
      <table className={styles.table} aria-describedby="comparison-guidance">
        <caption>Décapage laser et aérogommage : les applications en un regard</caption>
        <colgroup><col className={styles.supportColumn} /><col /><col /></colgroup>
        <thead><tr><th scope="col">Support ou application</th><th scope="col">Décapage laser</th><th scope="col">Aérogommage</th></tr></thead>
        <tbody>{comparisons.map(([support, laser, aero]) => <tr key={support}><th scope="row">{support}</th><td><Suitability level={laser} /></td><td><Suitability level={aero} /></td></tr>)}</tbody>
      </table>
    </div>
    <p id="comparison-guidance" className={styles.guidance}>Repères indicatifs, à confirmer après examen et essai préalable : matériau, revêtement, état et finition souhaitée. Sur le bois, le laser peut échauffer les fibres et l’abrasif marquer le veinage. Pierre, brique, placages, composites et surfaces fragiles exigent des précautions spécifiques. Sur les pièces mécaniques, les tolérances et la protection des organes sont déterminantes ; sur les grandes surfaces, le rendement dépend du revêtement et de l’accès.</p>
    <div className={styles.callout}><p>Vous hésitez entre les deux techniques ? Envoyez-nous des photos de votre projet, nous vous conseillerons la solution la plus adaptée.</p><Link className="primary-button" href="/contact">Demander un devis</Link></div>
  </div></LaserAnimatedBackground>;
}

export function ProjectJourney() {
  const steps = ["Vous nous envoyez quelques photos", "Nous étudions votre besoin", "Nous vous conseillons la solution adaptée", "Nous vous transmettons votre devis"];
  return <section className="content-section project-section"><div className="shell"><SectionTitle eyebrow="Vous avez un projet ?" title="Envoyez-nous quelques photos." /><ol className="project-steps">{steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol><Link className="primary-button" href="/contact">Parler de mon projet →</Link></div></section>;
}
