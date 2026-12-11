# AZUR LASER

Site vitrine d’AZUR LASER, entreprise spécialisée dans le décapage laser et
l’aérogommage.

## Stack

- Next.js avec App Router
- TypeScript
- Tailwind CSS
- ESLint

## Développement

```bash
npm install
npm run dev
```

Le site est ensuite disponible sur [http://localhost:3000](http://localhost:3000).

## Navigation prévue

- Accueil
- Décapage laser
- Aérogommage
- Réalisations
- Zone d’intervention
- Contact / Devis

## GOOGLE BUSINESS PROFILE À CONFIGURER

- [ ] Vérifier le nom AZUR LASER
- [ ] Vérifier la catégorie
- [ ] Renseigner le téléphone réel
- [ ] Renseigner le site web
- [ ] Définir la zone desservie
- [ ] Renseigner les horaires
- [ ] Ajouter des photos authentiques
- [ ] Rédiger et vérifier la description

## Informations société et mise en production

Les coordonnées commerciales et les informations administratives ont une source unique : `lib/company.ts`, protégée par `server-only`. L’objet `company` contient uniquement les informations commerciales ; `administration` contient le siège et les informations légales. Ne pas transmettre ces objets en bloc à un composant client. L’adresse du siège est rendue uniquement dans les mentions légales, qui ne sont pas préchargées depuis le footer et sont exclues du sitemap avec `noindex, follow`.

- Configuration du formulaire : [CONFIGURATION_FORMULAIRE.md](CONFIGURATION_FORMULAIRE.md)
- Informations nécessaires aux CGV : [CGV_A_FINALISER.md](CGV_A_FINALISER.md)
- Audit et réserves avant publication : [COMPTE_RENDU_ADMIN_RGPD_SEO.md](COMPTE_RENDU_ADMIN_RGPD_SEO.md)
- Vérifications locales, messagerie désactivée : `node scripts/verify-site.mjs` (serveur de production sur le port 3100).

Aucun envoi n’est disponible sans configuration explicite. Aucun hébergeur, fournisseur de boîte e-mail ou médiateur n’est affirmé sans preuve. Ne pas publier définitivement avant de compléter ces informations et de vérifier le fonctionnement réel de la messagerie et le rendu sur les appareils cibles.

## SEO local et contenus

- Audit : [AUDIT_SEO.md](AUDIT_SEO.md)
- Stratégie : [STRATEGIE_SEO_LOCALE.md](STRATEGIE_SEO_LOCALE.md)
- Bilan et limites : [COMPTE_RENDU_SEO.md](COMPTE_RENDU_SEO.md)
- Source éditoriale : `lib/seo/pages.json` ; sujets : `lib/seo/topics.json`.
- Exports de suivi : `node scripts/export-seo-data.mjs`.
- Recette HTTP SEO, avec un serveur de production local sur 3100 : `node scripts/verify-seo.mjs`.

Les brouillons du registre ne sont pas publiés. Avant de passer une fiche en `published`, vérifier sa pertinence, la compatibilité technique et ses liens ; les pages ne doivent jamais être créées par simple remplacement d’un nom de commune. Les CSV de planification et données complètes de communes restent hors du dossier public.

## Microsoft Clarity et consentement

Projet `zrkywsv07n`, chargé après accord uniquement. Source du gestionnaire : `components/analytics/consent-manager.tsx` ; règles et runtime : `lib/analytics/`. Le refus publicitaire est permanent dans l’intégration ; contact, mentions légales et recherche de commune sont exclus, ainsi que les URL avec paramètres/fragments. Le retrait recharge le document si le tag était chargé pour arrêter l’instance.

Détails, limites, recette navigateur et réglages Microsoft restant à confirmer : [COMPTE_RENDU_CLARITY.md](COMPTE_RENDU_CLARITY.md). Tests déterministes, sans trafic Microsoft : `node scripts/verify-clarity.mjs`. La vérification réseau réelle, le masquage dans le projet et les essais mobile restent nécessaires avant publication.
