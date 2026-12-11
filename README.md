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
