import { SeoHub } from "@/components/seo/seo-hub";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Conseils décapage : choisir une méthode adaptée", "Laser, aérogommage ou alternative au sablage : comprenez les procédés, les supports et les précautions avant de demander un devis.", "/conseils");
export default function Page() { return <SeoHub section="conseils" />; }