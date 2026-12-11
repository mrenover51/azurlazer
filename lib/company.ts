import "server-only";

// Source unique : module exclusivement serveur, ne jamais sérialiser en bloc.
export const company = {
  name: "AZUR LASER",
  phone: "06 83 63 98 45",
  phoneHref: "+33683639845",
  email: "contact@azurlaser.fr",
  siteUrl: "https://www.azurlaser.fr",
  logo: "/logo/logoazur.png",
  location: "Roquebrune-sur-Argens (83520) – Var",
  intervention: {
    departureCity: "Fréjus",
    department: "Var (83)",
    radius: "Intervention dans un rayon d’environ 100 km autour de Fréjus",
    mainCities: ["Fréjus", "Saint-Raphaël", "Roquebrune-sur-Argens", "Puget-sur-Argens", "Sainte-Maxime", "Saint-Tropez", "Draguignan", "Cannes", "Antibes"],
    departments: ["Var", "Alpes-Maritimes"],
  },
  services: ["Décapage laser", "Aérogommage"],
} as const;

// Données administratives réservées aux mentions légales.
export const administration = {
  legalName: "AZUR LASER",
  legalForm: "SARL à associé unique (EURL)",
  capital: "1 000 €",
  manager: "Jordan Jacky Olivier PONTET",
  publicationDirector: "Jordan Jacky Olivier PONTET",
  publicationDirectorConfirmed: false,
  siren: "133332213",
  siret: "13333221300015",
  address: "85 Domaine des Deux Collines, 83520 Roquebrune-sur-Argens, France",
  ape: "8121Z – Nettoyage courant des bâtiments",
  aprm: "8129BP – Autres services de nettoyage",
  rneDate: "10 décembre 2026",
  activityStart: "20 novembre 2026",
  policyUpdated: "11 décembre 2026",
  activities: "Décapage, nettoyage, rénovation, préparation et traitement de surfaces, notamment par laser, aérogommage, sablage, hydrogommage et autres procédés adaptés.",
  host: null,
  mediator: null,
  vat: null,
  rcs: null,
} as const;
