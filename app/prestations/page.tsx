import { SeoHub } from "@/components/seo/seo-hub";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Décapage par support : bois, métal et pierre", "Volets, meubles, portails, pièces mécaniques et pierre : trouvez les informations utiles au devis de décapage autour de Fréjus.", "/prestations");
export default function Page() { return <SeoHub section="prestations" />; }