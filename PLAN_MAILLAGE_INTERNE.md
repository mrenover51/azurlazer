# Plan de maillage interne

## Rôles des pages

- Accueil : techniques, quelques supports représentatifs, réalisations, contact et secteur commercial.
- /decapage-laser : principe du procédé -> portails, pièces mécaniques, hélices.
- /aerogommage : principe du procédé -> volets, meubles, escaliers, poutres, pierre et terrasses.
- /prestations : répertoire exhaustif des neuf pages de supports finalisées, sans liste de villes.
- /professionnels : accompagnement commercial -> pièces et demandes types ; /secteurs : contraintes par métier -> mêmes supports pertinents.
- /realisations : comparateurs conservés -> pièces mécaniques, hélices, pierre ; ne pas prétendre qu’un comparateur prouve une technique, un lieu ou une prestation non documentés.
- /zone-intervention : carte et recherche -> pages Var et Alpes-Maritimes ; chaque page départementale -> carte et quatre supports pertinents.
- /conseils : guide comparatif -> pages techniques et supports ; futurs guides seulement après différenciation éditoriale.
- Footer : accès aux trois répertoires et aux pages légales conservé. Pas de modification de densité du header desktop.

## Parcours d’une page de support

Fil d’Ariane Accueil > Prestations par support > Support. Une page contient ses propres précautions et questions, puis des liens vers deux supports proches, les deux techniques, le comparatif, les secteurs et les deux départements. Les boutons orientent vers /contact?projet=slug, tel et mailto ; le formulaire n’accepte que les slugs publiés pour le préremplissage. La canonique de contact reste /contact sans paramètre.

La carte et les pages locales utilisent des repères commerciaux, jamais des adresses inventées. Les ancres décrivent la destination (comprendre le laser, projets de volets, comparer les procédés) plutôt qu’une répétition systématique de la requête géographique.

## Évolution

Ne pas ajouter les 465 communes en liens au footer ni décliner les 19 530 lignes du CSV. Une nouvelle page doit être liée depuis son répertoire et au moins un contexte pertinent. Les liens ne sont créés que vers status=published. Une page locale future exigera une preuve ou une utilité propre et un rôle distinct de la page départementale.

La vérification scripts/verify-seo.mjs reconstruit un graphe des liens HTML depuis l’accueil, contrôle l’accessibilité de toutes les pages et rejette les destinations inconnues. L’absence de page orpheline concerne les routes publiées connues du registre, pas l’ensemble des URL imaginables.
