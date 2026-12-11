# Stratégie SEO locale — AZUR LASER

## Positionnement et périmètre

Répondre d’abord à un problème de surface : peinture sur des volets, vernis d’un meuble, corrosion d’une pièce, revêtement d’un portail ou salissures sur pierre. Le laser et l’aérogommage restent les procédés présentés. Sablage, microsablage et autres appellations sont des pistes lexicales à expliquer, jamais la preuve qu’une prestation supplémentaire est disponible.

Le siège officiel communiqué est Roquebrune-sur-Argens. Fréjus est le repère public approximatif et le secteur commercial historique. Ni la base géographique ni les données structurées ne contiennent l’adresse personnelle. Aucun faux établissement n’est annoncé.

## Base géographique et priorité

Source : API Découpage administratif, requête et date exactes conservées dans lib/seo/communes.json. Récupération de 34 969 communes françaises, puis calcul Haversine à partir du centre officiel de Fréjus (rayon terrestre moyen 6 371,0088 km). Un centre à 100 km ou moins est retenu ; aucune distance n’est arrondie avant le filtre.

Résultat : 465 communes, dont Var 153, Alpes-Maritimes 163, Alpes-de-Haute-Provence 123, Bouches-du-Rhône 23 et Vaucluse 3. Ce sont des distances centre à centre à vol d’oiseau, pas une promesse de couverture, un temps de route, un tarif ou un rayon depuis le domicile. Les communes dont seul un bord intersecte le disque ne sont pas incluses si leur centre est au-delà. Les localités étrangères ne font pas partie de cette base de communes françaises.

Les 61 communes explicitement proposées ont été rapprochées des données officielles : toutes ont leur centre dans le rayon selon cette méthode. Golfe-Juan est rattaché à Vallauris et Juan-les-Pins à Antibes ; ne pas les compter comme communes ou agences supplémentaires.

Priorité éditoriale, sans volume de demande inventé :

- P1 : distance <= 25 km et population API >= 4 000 habitants, avec prise en compte du siège officiel ; 19 communes.
- P2 : population >= 10 000, ou distance <= 50 km et population >= 2 500, et quelques secteurs sélectionnés manuellement à étudier ; 83 communes.
- P3 : autres communes ; 363 communes.

La population provient du champ population de l’API ; son millésime n’est pas précisé dans cette réponse et n’est pas présenté comme une population 2026. Ports, résidences secondaires, patrimoine, zones industrielles, garages et typologie d’habitat ne sont pas mesurés dans ce jeu. Le CSV les indique comme à documenter ; aucun score économique fondé sur ces critères n’est inventé. Compléter la priorité avec des données INSEE/BPE et des sources territoriales ou portuaires avant une décision d’expansion.

Var et Alpes-Maritimes sont les départements habituels. Les autres communes sont des prospects géographiquement éligibles, mais leur desserte commerciale doit être confirmée ; elles ne sont pas ajoutées au areaServed comme zones garanties.

## Architecture et publication progressive

Phase 1 réalisée localement : neuf pages supports, deux pages départementales, un comparatif et trois répertoires. Le site totalise 24 pages éditoriales et légales, dont 23 indexables. Les deux pages techniques existantes restent les piliers par procédé.

Phase 2 prévue : 26 sujets, dont six pages sectorielles et des applications spécialisées. Exiger une confirmation écrite du matériel, des matériaux, des limites, des protections et de l’organisation. Le nautisme priorise les hélices et pièces accessibles ; ne pas étendre sans preuve aux coques, antifoulings ou interventions à flot. La mécanique ne devient pas une promesse de traitement de précision, de moteur assemblé ou de dégraissage universel.

Phase 3 prévue : 20 sujets dont dix pages locales et des articles. Choisir les villes selon demandes réelles et preuves locales. Une page de commune doit apporter un cas documenté, des contraintes et des informations spécifiques utiles, pas un remplacement de nom de ville. Les 46 sujets différés répondent 404 et sont absents des liens publics et du sitemap.

## Base sémantique et matrice

42 groupes d’intention, 176 expressions et variantes de départ. Le classement couvre procédés, supports, matériaux, problèmes, résultats recherchés, métiers, particuliers/professionnels et questions. Les localisations proviennent de la base officielle. Pas d’accès à un outil de volumes ou au compte Search Console : toutes les expressions sont des hypothèses à valider.

MATRICE_MOTS_CLES.csv croise les 42 groupes avec les 465 communes : 19 530 opportunités de planification, pas 19 530 pages. Une ligne référence une URL thématique existante ou planifiée, ses variantes, sa priorité, ses sources, son indexabilité et ses confirmations. Les sous-types comme chaises ou buffets sont regroupés sous meubles tant que l’intention reste identique.

## Pilotage par résultats réels

Après autorisation et publication : vérifier le fichier Search Console, soumettre le sitemap www, inspecter un échantillon de pages et surveiller les exclusions attendues. Exporter ensuite les requêtes/pages : impressions, clics et CTR, en distinguant techniques, supports, localisations et questions. Comparer les périodes disponibles avec prudence et ne pas traiter une position moyenne comme un classement universel.

Suivre aussi les demandes réellement reçues, avec l’accord et les modalités RGPD appropriées, en notant support, commune, faisabilité et résultat commercial. Aucun outil de suivi ou cookie n’a été ajouté ici. La réception e-mail est un prérequis opérationnel : l’interface reste honnêtement indisponible tant que le prestataire n’est pas activé.

Références : https://geo.api.gouv.fr/decoupage-administratif/communes ; https://developers.google.com/search/docs/essentials/spam-policies ; https://developers.google.com/search/docs/fundamentals/creating-helpful-content
