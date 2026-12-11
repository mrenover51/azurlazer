# Plan de contenu SEO

## Phase 1 — contenus finalisés localement

Neuf pages supports : /prestations/decapage-volets-bois, decapage-meubles, decapage-portails, decapage-escaliers, decapage-poutres, nettoyage-pieces-mecaniques, decapage-helices-bateau, nettoyage-pierre et nettoyage-terrasses.

Deux pages géographiques : /zone-intervention/var et /zone-intervention/alpes-maritimes. Une page conseils : /conseils/laser-ou-aerogommage. Trois répertoires : /prestations, /secteurs et /conseils.

Les pages contiennent diagnostic du support, choix conditionnel de méthode, limites propres, informations de chiffrage, questions, liens pertinents et coordonnées directes. Elles ne prétendent pas illustrer un chantier grâce à une photo de banque d’images. Les comparateurs existants restent accessibles depuis les pages sans être dupliqués partout.

## Phase 2 — applications et métiers, 26 sujets différés

Le registre lib/seo/pages.json répertorie les sujets exacts. Six pages métiers (automobile, nautisme, industrie, bâtiment, patrimoine, ferronnerie) et vingt applications spécialisées sont conditionnées à une validation du périmètre : radiateurs, portes, bardages/chalets, charpentes, terrasses bois, aluminium, inox, structures métalliques, jantes, châssis, culasses/blocs moteurs, boiseries nautiques, moteurs marins, façades, patrimoine, graffitis, moules, machines/outillages, soudures et dégraissage.

Pour chaque sujet : obtenir la capacité réelle de l’équipement, les matériaux acceptés, les exclusions, des exemples documentés, l’organisation et les droits des médias. Un sujet non confirmé peut être fusionné dans une page existante ou abandonné. Une demande de dégraissage n’est pas automatiquement satisfaite par du laser ; une restauration complète ne doit pas être promise au titre du décapage.

## Phase 3 — guides et preuve locale, 20 sujets différés

Dix pages géographiques sont prévues comme candidates : Fréjus, Saint-Raphaël, Cannes, Saint-Tropez, Draguignan, Grasse, Antibes, Nice, Hyères, Toulon. Créer une page seulement si les projets et contraintes locales permettent un contenu distinct. L’adresse publique générale reste Roquebrune-sur-Argens ; aucune nouvelle agence.

Dix guides candidats : prix des volets, décaper des volets, décaper un meuble, retirer la rouille, facteurs du prix, matériaux laser, préparation avant peinture, rénovation d’escalier, nettoyage d’hélice et radiateur en fonte. Distinguer une information de décision d’un tutoriel opératoire dangereux. Ne pas publier des tarifs non fournis ; expliquer les paramètres et ce qu’un devis doit décrire.

## Critères de passage à publié

1. Intention différente ou valeur ajoutée démontrée par rapport aux pages existantes ; regrouper les variantes proches.
2. Compatibilité technique et périmètre commercial confirmés ; pas de promesse universelle ni de délai inventé.
3. Contenu original vérifié, limites utiles, preuve et photographies correctement qualifiées.
4. Métadonnées uniques, H1, liens entrants et sortants, devis et appels accessibles.
5. Ajouter/modifier la fiche dans lib/seo/pages.json, passer status à published, puis lancer export, lint, build et vérifications ; ne pas le faire pour contourner une validation manquante.
6. Mettre à jour la date éditoriale uniquement après un changement réel et significatif. Le sitemap actuel omet lastmod plutôt que de présenter un build comme une mise à jour.

Les registres et CSV sont des documents internes du dépôt, pas une liste de services automatiquement mise en ligne. Les brouillons restent en 404 et sans présence dans le sitemap.

## FAQ et données structurées

Des questions/réponses utiles restent visibles sur les pages ; aucun avantage de résultat enrichi n’est promis. La documentation Google consultée indique que les résultats enrichis FAQ ne sont plus affichés depuis mai 2026 ; aucun balisage FAQPage n’a donc été ajouté pour poursuivre un affichage disparu. Les schémas retenus décrivent l’organisation, les services, les pages, le site, le fil d’Ariane et l’article comparatif.

Source : https://developers.google.com/search/updates et https://support.google.com/webmasters/answer/6211453
