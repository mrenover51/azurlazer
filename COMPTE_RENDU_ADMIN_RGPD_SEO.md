# Compte rendu — administration, confidentialité, RGPD et SEO

Intervention locale du 11 décembre 2026. Aucun push, déploiement, changement DNS ou envoi réel d’e-mail. Le site ne doit pas être présenté comme juridiquement finalisé tant que les informations et configurations manquantes ci-dessous ne sont pas validées.

## Analyse initiale

Projet Next.js 16.3 / React 19 avec neuf pages publiques, App Router, CSS responsive existant, photographies locales, galerie et sliders avant/après. Arbre Git initialement propre. Documentation Next.js locale consultée pour les métadonnées, robots, sitemap, Route Handlers et séparation serveur/client.

La configuration société contenait des valeurs provisoires. Les pages légales existaient mais étaient incomplètes ; les mentions légales figuraient dans le sitemap sans noindex. Le formulaire utilisait seulement un temporisateur et n’envoyait rien : aucune route serveur, aucune messagerie ni variable d’environnement configurée dans le dépôt. Aucune preuve de l’hébergement effectif ni du fournisseur de boîte e-mail n’a été trouvée. Une tentative de lecture publique d’azurlaser.fr n’a pas abouti ; aucune conclusion n’en est tirée sur sa disponibilité réelle.

## Fichiers et pages

| Fichier modifié ou ajouté | Objet |
| --- | --- |
| `lib/company.ts` | Source unique, objets commerciaux/administratifs distincts et protection server-only |
| `lib/metadata.ts` | Image Open Graph avec logo officiel |
| `app/layout.tsx` | Base URL de production et données structurées Organization / Service sans adresse |
| `app/page.tsx` | Implantation à proximité de Fréjus, secteur commercial conservé |
| `components/hero.tsx` | Téléphone réel cliquable, retrait du comportement provisoire |
| `app/contact/page.tsx` | Téléphone, e-mail, localisation générale, zone et état réel du service d’envoi |
| `components/contact/contact-form.tsx` | Champs utiles, information RGPD sans consentement imposé, envoi réel conditionnel, limites et erreurs explicites |
| `lib/contact-rules.ts` | Choix et limites partagés entre interface et serveur |
| `lib/contact-mail.ts` | Intégration serveur Resend préparée, secrets serveur, destinataire fixe |
| `app/api/contact/route.ts` | Validation serveur, contrôles multipart/photos et protections anti-abus |
| `app/mentions-legales/page.tsx` | Informations officielles fournies, réserves explicites, rubriques légales, noindex follow |
| `app/politique-confidentialite/page.tsx` | Traitements réels, droits, prestataires, durées proposées, transferts et cookies |
| `components/intervention/intervention-explorer.tsx` | Roquebrune-sur-Argens distinguée du repère commercial de Fréjus |
| `components/layout/footer.tsx` | Coordonnées cliquables, localisation générale, zone, crédit mrdstudio.fr et absence de préchargement des mentions légales |
| `app/site.css` | Lisibilité des informations ajoutées et prévention des débordements |
| `app/sitemap.ts` | Exclusion des mentions légales |
| `.gitignore`, `.env.example` | Modèle de configuration sans secret, désactivé par défaut |
| `scripts/verify-site.mjs` | Vérification HTTP reproductible sans envoi externe |
| `README.md` | Liens vers les consignes et documents de validation |
| `CONFIGURATION_FORMULAIRE.md` | Configuration précise, sécurité, limites et réception réelle à tester |
| `CGV_A_FINALISER.md` | Informations contractuelles à obtenir, particuliers/professionnels et rétractation |
| `COMPTE_RENDU_ADMIN_RGPD_SEO.md` | Présent compte rendu |

Accueil, contact, zone, mentions légales et politique de confidentialité mis à jour directement. Décapage laser, aérogommage, professionnels et réalisations bénéficient des coordonnées/footer et données structurées communs ; leurs photographies, contenus de prestation, animations et mises en page sont conservés. Toutes les URL existantes sont conservées. Aucun fichier image, logo, slider ou encadrement de slider n’est modifié.

## Coordonnées et informations intégrées

- AZUR LASER ; SARL à associé unique (EURL), capital 1 000 €.
- Téléphone : 06 83 63 98 45, lien `tel:+33683639845`.
- E-mail : contact@azurlaser.fr, lien `mailto:contact@azurlaser.fr`.
- URL de référence : https://www.azurlaser.fr ; canonicals et Open Graph associés aux pages.
- Localisation commerciale : Roquebrune-sur-Argens (83520) – Var ; rayon indicatif d’environ 100 km autour de Fréjus, Var / Alpes-Maritimes.
- Identifiants, gérant, capital, dates, codes APE/APRM et activités reproduits d’après les informations communiquées par le client ; aucune authentification de l’attestation originale n’a été effectuée.
- Les interventions sur rendez-vous chez les clients sont explicitement présentées comme à confirmer. Aucun accueil public ni établissement secondaire n’est annoncé.

## Protection de l’adresse

L’adresse complète est définie uniquement dans la partie administrative de la configuration et rendue seulement sur les mentions légales. Elle ne figure pas dans les métadonnées, JSON-LD, coordonnées commerciales, contact, footer, carte, liens géographiques ni bundles JavaScript clients contrôlés. Le module de configuration refuse les imports clients. Les composants clients ne reçoivent que les valeurs publiques nécessaires ; aucun objet administratif n’est sérialisé en bloc.

La page reste accessible depuis le footer, avec `noindex, follow`, absente du sitemap et accessible aux robots. Son préchargement automatique est désactivé dans les liens du footer et de la politique. L’absence d’indexation n’est pas une garantie de confidentialité absolue : une page légale demeure publique et les moteurs doivent prendre en compte la directive après exploration.

## RGPD et cookies

Information concise près du bouton ; lien vers la politique ; suppression de la case de consentement artificielle. Les demandes de devis reposent sur les mesures précontractuelles, avec distinction du suivi des interlocuteurs professionnels et des finalités de sécurité. Identité, destinataires, photos, droits applicables, modalités d’exercice, CNIL, mesures techniques et date de mise à jour sont renseignés. Aucune certification CNIL ni DPO fictif. La proposition de conservation de 12 mois pour les demandes sans contrat est clairement à valider ; aucune purge automatique de la boîte e-mail n’est prétendue.

Audit du code, des dépendances et des réponses HTTP locales : pas de Google Analytics, Google Maps, Meta Pixel, Vercel Analytics, Speed Insights, iframe vidéo, localStorage, sessionStorage ou cookie de suivi déclaré. Les pages locales contrôlées ne renvoient pas de Set-Cookie. Les polices next/font et photos sont servies par le site ; les éventuels téléchargements de polices au build ne sont pas des requêtes Google depuis le navigateur visiteur.

Services externes existants conservés : fonds OpenStreetMap par Leaflet et geo.api.gouv.fr après recherche de commune. Leur traitement de l’IP et des requêtes est décrit ; les centres géographiques ne sont pas une adresse privée. Aucun identifiant de suivi n’est ajouté dans ces intégrations par le code. Aucun bandeau inutile n’est ajouté. Ce constat est limité au code et au serveur local : les en-têtes effectifs des fournisseurs tiers, les scripts injectés et réglages d’hébergement doivent être audités dans le navigateur en production. Une requête réseau vers un tiers ne suffit pas, à elle seule, à établir l’existence d’un traceur soumis au consentement.

## Formulaire

Intégration Resend proposée et préparée, désactivée par défaut. Le bouton indique l’indisponibilité et les coordonnées directes sont proposées. Une demande valide à l’API sans configuration renvoie 503 ; aucune réussite n’est simulée. La réception réelle à contact@azurlaser.fr n’est pas vérifiée, car ni prestataire validé, ni clé, ni adresse d’expédition authentifiée ne sont disponibles.

Contrôles prévus : origine, format, taille réelle du flux même sans Content-Length, champs obligatoires/longueurs/valeurs autorisées, téléphone, e-mail, code postal, piège anti-robot, délai de saisie, limitation mémoire de fréquence. Trois photos maximum, 750 ko chacune, taille totale de requête 2,5 Mo ; extension, MIME et signature JPG/PNG/WebP contrôlés côté serveur. Les noms de pièces sont générés côté serveur. Pas de stockage public des pièces ni de clé client. Le formulaire utilise POST multipart pour éviter l’exposition des champs dans une URL.

Limites explicites : les signatures ne remplacent pas un antivirus, les EXIF ne sont pas nettoyés ; le compteur mémoire n’est ni distribué ni persistant et le délai anti-robot reste contournable. Le WAF/limiteur distribué et la sécurité de la boîte doivent être configurés avant activation. Le succès annoncé après configuration indique l’acceptation du service d’envoi, pas une livraison finale vérifiée. Procédure complète dans CONFIGURATION_FORMULAIRE.md.

## SIRET — divergence avec la demande initiale

Le numéro 13333221300015 est conservé sans modification. Contrairement à l’anomalie annoncée dans la demande, le calcul standard de Luhn donne **40**, multiple de 10 : le contrôle réussit. Le SIREN 133332213 donne **30** et passe également. Aucune fausse affirmation d’échec n’est donc publiée. La validité arithmétique ne prouve ni l’attribution de l’identifiant ni l’immatriculation ; le contrôle administratif de l’attestation reste nécessaire.

Référence de l’INSEE pour l’algorithme : https://xml.insee.fr/schema/siret.html

## Informations à obtenir avant publication définitive

1. Hébergeur réel : contrat/projet de production, raison sociale, adresse, téléphone et site. Vercel et IONOS ne sont pas présentés comme prestataires confirmés ; distinguer hébergement, registrar et boîte e-mail.
2. Médiateur effectivement conventionné : nom, adresse, site et modalités. La rubrique actuelle signale le manque ; elle ne remplit pas à elle seule l’obligation d’identification du médiateur. Aucun ancien lien européen de règlement en ligne des litiges n’est ajouté.
3. Greffe, RCS, régime de TVA et numéro intracommunautaire le cas échéant ; preuve administrative des identifiants.
4. Confirmation de Jordan Jacky Olivier PONTET comme directeur de publication.
5. Assurance et mentions éventuelles selon les prestations, sur la base de l’attestation réelle.
6. Confirmation de l’organisation des rendez-vous et interventions chez les clients.
7. Prestataire e-mail, DPA, sous-traitants, lieux/garanties de transfert et durées des journaux ; configuration DNS/secrets/WAF, puis réception et réponse réellement testées.
8. Durées de conservation approuvées par traitement, gestion des archives, photos, sauvegardes et purge effectivement mise en œuvre dans la messagerie.
9. Conditions de devis, prix, paiement, délais, annulation, responsabilités, garanties, rétractation et CGV adaptées aux parcours réels. Détail dans CGV_A_FINALISER.md. Aucune CGV inachevée n’est publiée.

## Vérifications et limites

- `npm run lint` : réussi.
- `npm run build` : réussi, compilation et TypeScript compris. Avertissement non bloquant : Next.js ignore le pnpm-workspace.yaml situé dans le dossier utilisateur hors du dépôt ; le projet utilise son package-lock et reste compilable.
- Neuf pages : HTTP 200, canonicals de production, contacts cliquables, JSON-LD parseable, absence de siège en dehors des mentions, absence de valeurs provisoires de coordonnées.
- 28 liens/ressources internes contrôlés : aucune erreur HTTP. Les liens externes de crédits et services tiers restent soumis à leur disponibilité ; tous n’ont pas été testés dans un navigateur.
- Sitemap et robots : contrôlés ; mentions légales exclues et explorables, noindex follow présent.
- Bundles publics `.next/static` : absence d’adresse complète ; métadonnées et JSON-LD sans adresse.
- API : validation et erreurs vérifiées avec des demandes fictives, sans envoi externe ; refus des origines étrangères, formats invalides, champs invalides/dupliqués, piège anti-spam, fichier falsifié, SVG, dépassements de taille/nombre, requête globale volumineuse ; cas valide sans configuration refusé ; limitation de fréquence testée.
- `git diff --check` : aucune erreur de whitespace ; Git signale seulement la normalisation LF/CRLF.
- `git status` : uniquement modifications locales et nouveaux fichiers de cette intervention ; aucun push ni déploiement.
- Régression visuelle, responsive ordinateur/tablette/smartphone, interaction des sliders/carte et console JavaScript du navigateur : **non validés visuellement**. Le contrôle automatisé Chrome est indisponible (browser access host unavailable puis continuation expirée). Les règles responsive existantes et médias sont conservés ; cela ne remplace pas ces essais. Réception e-mail, délivrabilité et scripts propres à l’hébergeur : à vérifier après configuration sur un environnement de préproduction validé.

## Sources officielles consultées

- Mentions obligatoires : https://entreprendre.service-public.gouv.fr/vosdroits/F37351
- Médiation : https://entreprendre.service-public.gouv.fr/vosdroits/F33338
- Information des formulaires : https://www.cnil.fr/fr/exemples-de-formulaire-de-collecte-de-donnees-caractere-personnel
- Cookies : https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi
- CGV : https://entreprendre.service-public.gouv.fr/vosdroits/F33527
- Rétractation : https://www.legifrance.gouv.fr/codes/id/LEGIARTI000032226830/
- Carte : https://operations.osmfoundation.org/policies/tiles/ et https://osmfoundation.org/wiki/Privacy_Policy

Les textes ajoutés sont adaptés aux fonctions observées ; ils ne constituent pas une certification générale de conformité de l’activité, de ses contrats ou de son hébergement.

## Complément — domaine officiel avec www

L’URL de référence a été corrigée en `https://www.azurlaser.fr` dans la configuration centrale et les tests. Les pages légales et de confidentialité affichent explicitement cette URL. L’adresse e-mail est conservée sans www. Le DNS public et les réponses HTTP confirment Vercel : le domaine sans www redirige déjà en 308 vers www, avec conservation du chemin et des paramètres testés. Aucune modification DNS requise identifiée, aucun changement de compte effectué. L’hébergement technique Vercel est désormais observé publiquement ; l’identité contractuelle et les coordonnées légales restent à compléter. Détails et limites de l’inspection privée dans VERIFICATION_DOMAINE.md.
