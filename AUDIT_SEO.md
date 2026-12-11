# Audit SEO — AZUR LASER

Audit local du 11 décembre 2026, avant extension. Domaine officiel : https://www.azurlaser.fr. Aucun accès aux performances Google Search Console ou aux volumes de recherche. Les mots-clés sont des hypothèses commerciales, pas des données de demande mesurées.

## État initial et opportunités

| Axe | Constat initial | Intervention / décision |
| --- | --- | --- |
| Architecture | Next.js 16.3, App Router, 9 pages publiques ; techniques et clientèle déjà couvertes | Conserver les URL ; ajouter des routes par support et des répertoires thématiques |
| Sémantique | Laser / aérogommage présents, intentions « objet + problème » peu développées | 9 pages support distinctes, un comparatif ; variantes regroupées par intention |
| Géographie | Carte Leaflet, recherche API publique, petit échantillon de communes ; Fréjus est un repère commercial | Base officielle complète filtrée à 100 km ; pages Var et Alpes-Maritimes ; pas de pages de villes permutées |
| Métadonnées | Titres, descriptions, canonical www et Open Graph déjà présents | Conserver et compléter Twitter Cards et robots explicites ; métadonnées propres aux nouvelles pages |
| H1/H2/H3 | H1 existants liés aux pages commerciales ; contenus majoritairement par technique | Un H1 propre par nouvelle page ; sections de diagnostic, méthode, limites, prix et FAQ spécifiques |
| Maillage | Navigation principale et footer, peu de liens vers des supports détaillés | Répertoires Prestations / Secteurs / Conseils, liens contextuels, fils d’Ariane et appels au devis |
| Données structurées | Organization et catalogue simple de services, sans adresse privée | Service, WebSite, WebPage, Article et BreadcrumbList sur les nouvelles pages selon leur rôle |
| Sitemap | 8 pages indexables, mentions légales exclues | 23 URL indexables ; uniquement contenu finalisé ; pas de dates ou fréquences artificielles |
| Robots / vie privée | Mentions légales noindex follow, exploration autorisée ; administration server-only | Dispositions conservées ; aucune adresse privée dans le SEO commercial |
| Photos | Next/Image, photos locales et comparateurs existants ; illustrations documentées séparément | Aucun fichier photo ou slider modifié ; sources d’illustration signalées sur les nouvelles pages |
| Image défectueuse | Le bandeau Professionnels référence industrial-mechanical-gears.webp, absent du disque | Chemin corrigé vers automotive-engine.webp, photographie déjà présente et documentée |
| Conversion | Formulaire serveur préparé mais messagerie non configurée | Conserver l’indisponibilité honnête ; préremplir support, technique proposée et trame du projet depuis une page publiée |
| Scripts | Leaflet chargé dynamiquement pour la carte ; formulaire et sliders clients | Les pages SEO et leurs répertoires sont des composants serveur statiques, sans nouveau widget de suivi |
| Search Console | Fichier de validation dans public | Fichier conservé à l’octet près, accessible localement en 200 |

## Performances et mobile

Les fichiers sources les plus lourds atteignent environ 2 Mo (hero et certains comparateurs). Ils sont déjà servis avec Next/Image et tailles déclarées. Ne pas réencoder ou supprimer ces photographies sans vérifier le rendu des comparateurs. Les nouvelles pages réutilisent des WebP documentés et un bandeau Next/Image ; pas de banque d’images ni dépendance ajoutée. Aucune matrice ou base de 465 communes n’est importée dans un composant client.

Les polices sont gérées par next/font. Le CSS ajouté est un module limité aux nouveaux composants : grille de cartes adaptative, texte de largeur maîtrisée, colonne latérale remise dans le flux sur mobile, tableaux dans une zone défilable et boutons revenant à la ligne. Les styles des sliders et leurs encadrements ne sont pas modifiés.

LCP, CLS et INP ne peuvent pas être déduits d’un build ou d’un temps de réponse HTTP local. Le contrôle automatisé du navigateur n’est pas opérationnel dans cette session : browser access host unavailable puis échec de capture de l’état Chrome. Aucun score Lighthouse ni aucune mesure Core Web Vitals n’est affirmé. Prévoir des essais réels mobile/tablette/ordinateur avant production puis des données de terrain Search Console si elles deviennent disponibles.

## Duplication et cannibalisation

- /decapage-laser et /aerogommage répondent au choix d’une technique ; les pages /prestations répondent à un support concret. Les introductions et questions sont différentes.
- /professionnels porte la relation commerciale ponctuelle ou récurrente ; /secteurs organise les contraintes de pièces par métier et renvoie à des supports réels, sans reprendre la même promesse d’ensemble.
- /zone-intervention reste l’outil de distance ; les deux pages départementales expliquent l’organisation et donnent des distances calculées. Elles n’inventent aucune agence.
- Les variantes proches (persiennes/volets ; buffets/commodes/meubles ; grilles/garde-corps/portails) partagent une cible. Ne pas leur créer une page chacune sans intention différente.
- Le guide comparatif explique les critères de choix et le vocabulaire « sablage » ; les pages commerciales restent les destinations de devis. Les guides prix / comment faire restent différés et devront être distingués des FAQ déjà présentes.
- Aucun produit cartésien ville × support n’est rendu sur le site. Les 19 530 combinaisons ne sont qu’un fichier de planification hors public.

## Contrôles

Les résultats finaux et limites sont consignés dans COMPTE_RENDU_SEO.md et lib/seo/verification.json. Les tests parcourent les 24 pages réelles, les métadonnées uniques, les liens, le sitemap, les images optimisées, les 404 de brouillons, la protection de l’adresse et le fichier Google. La validation HTML/JSON-LD locale ne constitue pas un résultat enrichi garanti ni une validation manuelle par Google.
