# Compte rendu interne — 12 décembre 2026

Document de travail conservé à la racine du dépôt, hors `public` et sans route ni lien public. Aucun push ni déploiement.

## Corrections

- Retrait de la ligne des radiateurs en fonte du comparatif, sans modification de ses styles.
- Suppression des deux sujets dédiés des registres SEO (prestation et conseil), et de leurs 930 déclinaisons locales dans la matrice. Exports, inventaire et statistiques régénérés. Les autres applications sur fonte sont conservées.
- Ces deux sujets étaient des brouillons jamais générés : leurs anciennes URL restent en 404, hors sitemap et sans lien interne. Aucune redirection vers une prestation différente, qui ne répondrait pas à cette demande.
- Recherche dans accueil, prestations, pages locales, FAQ, métadonnées, Schema.org, formulaires, scripts et catalogue de médias : aucune autre référence identifiée. Aucun média associé à ces deux brouillons. Images, animations, sliders, styles et logique de devis conservés.
- Retrait des notes de travail des mentions légales. Les rubriques manquantes restent visibles sous la formulation factuelle « non renseigné » : leur absence n’est pas résolue par ce nettoyage.
- Le siège reste réservé aux mentions légales ; aucune diffusion supplémentaire dans les données structurées, métadonnées ou coordonnées commerciales.

## Informations administratives à obtenir

- Direction de publication : Jordan Jacky Olivier PONTET est enregistré comme candidat, mais le drapeau explicite `publicationDirectorConfirmed` est faux. Confirmation demandée au client ; sans confirmation, le nom n’est pas affirmé dans cette rubrique. Le nom du gérant déjà fourni est conservé.
- Hébergeur : raison sociale du cocontractant, adresse, téléphone et site, d’après le contrat. La présence technique de Vercel déjà observée ne permet pas de déduire ces éléments contractuels.
- RCS et greffe ; régime de TVA et numéro intracommunautaire selon la situation de l’entreprise.
- Médiateur effectivement conventionné : nom, adresse et site internet.
- Vérification administrative des SIREN/SIRET, de l’immatriculation et des autres informations fournies sur l’attestation INPI originale. Les valeurs existantes sont conservées sans prétendre les authentifier ; le contrôle arithmétique ne vaut pas contrôle du registre.
- Assurance et mentions applicables aux prestations : obtenir l’attestation réelle, comme signalé dans le précédent compte rendu administratif.

Ces informations manquent encore pour finaliser les mentions légales ; aucune identité d’hébergeur, affiliation de médiation ou donnée fiscale n’a été inventée. Les autres points RGPD et contractuels recensés dans `COMPTE_RENDU_ADMIN_RGPD_SEO.md` restent à traiter séparément.

## Vérifications

- `npm run lint` : réussi.
- `npm run build` : réussi, compilation et TypeScript. Avertissement non bloquant déjà présent : fichier pnpm-workspace.yaml situé hors du dépôt ignoré.
- `node scripts/verify-seo.mjs` : réussi ; 25 pages en HTTP 200, 23 entrées sitemap, 44 brouillons en 404, aucune page orpheline, titres/descriptions/H1 uniques, données structurées et préremplissage du devis contrôlés, 54 ressources accessibles.
- Contrôle ciblé : les deux anciennes URL dédiées renvoient 404 ; aucune référence à cette prestation dans le sitemap ou le code public ; aucune annotation interne ciblée dans les mentions légales rendues.
- `git status --short` : exécuté, modifications locales uniquement. Aucun push.

La validation visuelle dans un navigateur n’a pas été effectuée. Les sources des styles, des animations, des sliders et des images sont inchangées.
