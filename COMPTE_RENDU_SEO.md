# Compte rendu SEO — AZUR LASER

Intervention locale du 11 décembre 2026 sur https://www.azurlaser.fr. Aucun push, déploiement, changement DNS, modification de fiche Google ou soumission Search Console. L’état indexable décrit ci-dessous est celui du projet local finalisé ; il ne signifie pas que Google a déjà indexé ces URL.

## Résultats quantifiés

| Indicateur | Résultat et périmètre |
| --- | --- |
| Communes françaises identifiées à <= 100 km | 465, distance entre centres de communes et Fréjus, à vol d’oiseau |
| Répartition | Var 153 ; Alpes-Maritimes 163 ; Alpes-de-Haute-Provence 123 ; Bouches-du-Rhône 23 ; Vaucluse 3 |
| Priorités éditoriales géographiques | P1 : 19 ; P2 : 83 ; P3 : 363 ; potentiel à compléter par des données économiques et commerciales |
| Communes suggérées explicitement vérifiées | 61, toutes dans le rayon selon la méthode choisie ; Golfe-Juan et Juan-les-Pins sont des localités rattachées, pas des communes supplémentaires |
| Groupes sémantiques | 42 intentions regroupées |
| Mots-clés et variantes de départ | 176 expressions, sans volumes ; hypothèses à valider dans Search Console |
| Opportunités thématiques × communes | 19 530 lignes de planification, pas des pages générées |
| Pages existantes optimisées | 9, directement ou via les métadonnées et le maillage communs |
| Nouvelles pages éditoriales ou répertoires | 15 |
| Total de pages réelles | 24, hors fichiers techniques/API et gabarit 404 |
| Pages indexables / sitemap | 23 ; mentions légales restent noindex follow |
| Sujets différés | 46, dont 26 en phase 2 et 20 en phase 3 ; non publiés, HTTP 404 |
| Pages orphelines détectées | 0 sur le graphe des routes publiées connues |

Le calcul utilise les centres de communes fournis par l’API officielle, pas l’adresse privée. Fréjus est le repère public approximatif ; le siège officiel reste Roquebrune-sur-Argens. Une éligibilité géographique ne constitue pas un engagement d’intervention. Les départements autres que Var et Alpes-Maritimes restent à confirmer commercialement.

## Pages créées

- /prestations : accès aux supports.
- /prestations/decapage-volets-bois : volets, persiennes, peinture, vernis et lasure.
- /prestations/decapage-meubles : meubles anciens, bois massif, placages, finitions et limites.
- /prestations/decapage-portails : portails métalliques, grilles et ferronneries, corrosion et protection ultérieure.
- /prestations/decapage-escaliers : marches, rampes, accès et conditions d’intervention intérieure.
- /prestations/decapage-poutres : poutres et boiseries, relief du bois et distinction des problèmes structurels.
- /prestations/nettoyage-pieces-mecaniques : pièces accessibles, tolérances, traitements et zones à préserver.
- /prestations/decapage-helices-bateau : pièces nautiques, alliages, état de démontage ; aucune réparation ou intervention à flot présumée.
- /prestations/nettoyage-pierre : murs et murets, pierre et joints, essai et conservation du relief.
- /prestations/nettoyage-terrasses : patios, dallages et pierre ; aucune universalité sur bois ou composite.
- /zone-intervention/var et /zone-intervention/alpes-maritimes : organisation, distances de quelques communes et précautions de déplacement, sans agence inventée.
- /conseils et /conseils/laser-ou-aerogommage : choix du procédé, vocabulaire sablage, limites et préparation d’un devis.
- /secteurs : qualification des contraintes par métier, renvois vers les supports et l’accompagnement existant.

Le gabarit 404 est également adapté à la charte, avec liens vers les prestations et le contact. Il ne fait pas partie des 15 pages éditoriales ni du sitemap.

## Secteurs et prestations

La première phase couvre les supports déjà présentés dans le site : bois/mobilier, ferronnerie, mécanique, pièces nautiques, pierre et sols extérieurs compatibles. Le répertoire secteurs explique les besoins de garages, artisans, bâtiment, nautisme et demandes industrielles ; les pages métiers détaillées restent différées.

Sablage et microsablage sont des variantes sémantiques étudiées, pas des prestations annoncées comme nouvellement commercialisées. Radiateurs, moules, jantes, châssis, dégraissage, soudures, machines complètes, coques, antifouling, patrimoine protégé et autres applications spécialisées requièrent une confirmation. Aucun tarif, délai, avis, certification ou chantier n’a été inventé.

## Architecture, SEO et conversion

- Registre central lib/seo/pages.json : statut, phase, intention éditoriale, contenu, FAQ, médias, liens et données de préremplissage. Les slugs publiés sont pré-générés ; les autres passent par une recherche dans les seuls contenus publiés puis notFound, sans contenu de brouillon servi.
- Source sémantique lib/seo/topics.json et base géographique officielle figée lib/seo/communes.json. Elles ne sont pas téléchargées en bloc par le navigateur ; les CSV de planification restent hors public.
- Métadonnées propres : title, description, canonical www, Open Graph, Twitter Cards et robots ; les 24 pages réelles ont des titres, descriptions et H1 différents.
- Organization existante conservée. WebSite, WebPage, Service, BreadcrumbList et Article ajoutés selon le rôle des nouvelles pages. Aucun LocalBusiness avec adresse incomplète ou domicile privé, aucune note ou certification fictive. Les FAQ restent visibles ; pas de promesse de résultat enrichi, et pas de FAQPage ajouté pour un affichage Google retiré en 2026.
- Sitemap de 23 URL utiles et indexables ; un seul fichier suffit à ce volume. lastmod et fréquences de modification sont omis plutôt qu’inventés. Robots conserve l’exploration des mentions légales pour lecture du noindex.
- Maillage contextuel depuis six pages commerciales principales, footer, répertoires, fils d’Ariane, pages associées et zones. Pas de liste de centaines de villes dans le site.
- Appels au devis, téléphone et e-mail ; /contact?projet=slug préremplit le support, une technique proposée et une trame de description depuis une page publiée uniquement. L’utilisateur peut modifier les valeurs et demander conseil. La canonique reste /contact sans paramètre.
- Formulaire serveur, contrôles et RGPD conservés. L’envoi n’est pas opérationnel sans la configuration prévue et reste honnêtement signalé comme indisponible. Aucun envoi réel n’a été testé ni simulé.

## Préservation et performances

Aucun fichier dans public, aucune photographie, logo, donnée de réalisation, composant de slider ou encadrement de slider n’est modifié. Les styles généraux du site restent conservés ; les nouveaux styles sont encapsulés dans un CSS Module. Le bandeau Professionnels pointait vers un fichier absent : son chemin a été corrigé vers une photographie déjà disponible, automotive-engine.webp. Le composant PageHero accepte désormais un ALT facultatif, sans changer l’affichage des pages existantes.

Les nouvelles routes utilisent le rendu serveur/génération statique, sans dépendance JavaScript ni outil de suivi ajouté. Les images passent par Next/Image et les WebP locaux ; sizes, remplissage du cadre et chargement prioritaire du seul bandeau restent cohérents. Les grilles et actions sont adaptatives et la colonne d’aide revient dans le flux sur mobile.

Aucun score de performance ni amélioration Core Web Vitals n’est affirmé. Les temps HTTP locaux du fichier de vérification ne sont ni LCP, ni CLS, ni INP, ni une prévision de performances Vercel.

## Vérifications finales

- npm run lint : réussi, sans erreur ni avertissement ESLint après correction des variables inutilisées.
- npm run build : réussi, compilation et TypeScript compris. Avertissement non bloquant déjà présent : pnpm-workspace.yaml situé hors du dépôt ignoré par Next.js.
- scripts/verify-seo.mjs : 24 pages en 200, métadonnées/canoniques/H1 uniques, 23 entrées sitemap, données JSON-LD parseables et cohérentes avec les types attendus, 46 brouillons en 404, un slug inconnu en 404, zéro page orpheline, préremplissage du contact contrôlé, 51 ressources optimisées ou scripts/CSS accessibles sans erreur HTTP.
- scripts/verify-site.mjs : neuf pages historiques, coordonnées et liens légaux, robots, sitemap, absence de siège dans les bundles clients ; 18 scénarios de validation du formulaire passent sans envoi externe.
- Fichier Google : /google858f8f08aecc6f3b.html retourne 200 en local sans redirection ; contenu et SHA-256 d’origine conservés (98f29d15b643b202ecc8d4fc9d63bc51c2a915efa13631d820fb797fb07198d1).
- Confidentialité : adresse complète absente des pages commerciales, métadonnées et schémas ; présente uniquement dans les mentions légales prévues. Aucun nouveau traceur ou stockage local.
- git diff --check : aucune erreur ; seuls avertissements Git de normalisation LF/CRLF.
- git status : fichiers de l’intervention uniquement, aucun commit/push/déploiement réalisé.

Contrôles non validés : rendu visuel réel ordinateur/tablette/mobile, interactions natives des sliders, console JavaScript du navigateur, Lighthouse et Core Web Vitals. Le contrôle Chrome a échoué (service navigateur indisponible puis capture inaccessible). Les composants et leurs tests HTTP/build sont conservés, mais cela ne remplace pas ces essais. Réception e-mail, validation du compte Search Console et résultats de classement non vérifiés, faute de configuration/données et d’autorisation d’action externe.

## Confirmations nécessaires

- Périmètre et équipement pour les sujets spécialisés, matériaux acceptés, accès, sécurité et gestion des résidus.
- Réalité des interventions hors Var/Alpes-Maritimes et priorités commerciales selon demande et rentabilité.
- Données économiques locales, ports, parc de garages, habitat et patrimoine : non mesurés dans la présente base ; la priorité reste une hypothèse éditoriale issue de distance/population et de choix manuels signalés.
- Provenance et droits de réutilisation des comparateurs existants avant de les qualifier davantage comme preuve d’un chantier, d’une ville ou d’un procédé précis. Les nouvelles pages utilisent des illustrations identifiées, sans attribuer de chantier fictif.
- Réception et délivrabilité du formulaire, prestataire et autres informations légales encore manquantes : les documents administratifs précédents restent applicables.

## Recommandations Search Console après validation

Vérifier la propriété du domaine canonique www (le fichier HTML doit rester accessible après déploiement), soumettre https://www.azurlaser.fr/sitemap.xml, inspecter les piliers et quelques pages supports puis départementales. Vérifier la canonique retenue, l’état de traitement du sitemap, les exclusions attendues (mentions noindex, brouillons 404) et les éventuelles erreurs de ressources. La soumission ne garantit pas l’indexation.

Exporter les requêtes et pages réellement visibles pour valider la base lexicale. Étudier notamment la répartition des impressions entre technique, support, problème et commune, puis les demandes de devis effectivement reçues. Surveiller la cannibalisation entre un guide et sa page commerciale avant d’élargir le contenu. Aucun volume, trafic ou résultat futur n’est prédit.

## Documents livrés

AUDIT_SEO.md ; STRATEGIE_SEO_LOCALE.md ; MATRICE_MOTS_CLES.csv ; COMMUNES_ZONE_INTERVENTION.csv ; INVENTAIRE_PAGES_SEO.csv ; PLAN_MAILLAGE_INTERNE.md ; STRATEGIE_GOOGLE_BUSINESS.md ; PLAN_CONTENU_SEO.md ; présent COMPTE_RENDU_SEO.md. Les CSV utilisent UTF-8 avec BOM et séparateur point-virgule. La matrice complète pèse environ 16 Mo et reste hors des ressources publiques.

## Maintenance

Modifier les contenus dans lib/seo/pages.json et les thèmes dans lib/seo/topics.json. Régénérer les exports via node scripts/export-seo-data.mjs. La géographie peut être rafraîchie explicitement avec node scripts/fetch-seo-geography.mjs, puis les distances et exemples éditoriaux doivent être revus ; aucun appel géographique n’est ajouté au build. Les données de lib/seo/verification.json sont des résultats d’un contrôle local, pas de l’analytique visiteur.

Commandes de recette : npm run lint ; npm run build ; npm run start -- --port 3100, puis dans un autre terminal node scripts/verify-seo.mjs et node scripts/verify-site.mjs, avec messagerie désactivée. Le second script déclenche volontairement la limite de requêtes ; repartir d’une instance fraîche avant de le relancer.

## Fichiers modifiés ou créés
- app/aerogommage/page.tsx
- app/contact/page.tsx
- app/decapage-laser/page.tsx
- app/page.tsx
- app/professionnels/page.tsx
- app/realisations/page.tsx
- app/sitemap.ts
- app/zone-intervention/page.tsx
- components/contact/contact-form.tsx
- components/layout/footer.tsx
- components/ui/page-hero.tsx
- lib/metadata.ts
- AUDIT_SEO.md
- COMMUNES_ZONE_INTERVENTION.csv
- COMPTE_RENDU_SEO.md
- INVENTAIRE_PAGES_SEO.csv
- MATRICE_MOTS_CLES.csv
- PLAN_CONTENU_SEO.md
- PLAN_MAILLAGE_INTERNE.md
- STRATEGIE_GOOGLE_BUSINESS.md
- STRATEGIE_SEO_LOCALE.md
- app/conseils/[slug]/page.tsx
- app/conseils/page.tsx
- app/not-found.tsx
- app/prestations/[slug]/page.tsx
- app/prestations/page.tsx
- app/secteurs/[slug]/page.tsx
- app/secteurs/page.tsx
- app/zone-intervention/[slug]/page.tsx
- components/seo/seo-document.tsx
- components/seo/seo-hub.tsx
- components/seo/seo.module.css
- lib/seo/communes.json
- lib/seo/pages.json
- lib/seo/registry.ts
- lib/seo/route.ts
- lib/seo/stats.json
- lib/seo/topics.json
- lib/seo/verification.json
- scripts/export-seo-data.mjs
- scripts/fetch-seo-geography.mjs
- scripts/verify-seo.mjs
- README.md
