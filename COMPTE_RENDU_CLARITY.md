# Microsoft Clarity — intégration et recette

Intervention locale du 11 décembre 2026. Projet Clarity : zrkywsv07n. Domaine canonique conservé : https://www.azurlaser.fr. Aucun push, déploiement, accès au tableau de bord Clarity ou changement de compte externe. Les modifications SEO déjà présentes et le fichier BingSiteAuth.xml trouvé à la racine restent conservés.

## Intégration

Composant global ConsentManager dans le layout App Router ; logique de chargement Clarity séparée et réutilisable. Le bootstrap Microsoft fourni est repris avec les types TypeScript, un identifiant de script et une politique de référent protectrice. Il reste asynchrone et n’est exécuté qu’après lecture d’un accord valide effectivement mémorisé.

Avant accord : aucune insertion du script, préconnexion, précharge ou commande envoyée à Clarity. Pas de mode cookieless volontairement activé. Microsoft précise que refuser via consentv2 peut laisser fonctionner un mode limité : l’intégration ne charge donc pas Clarity du tout dans ce cas.

Après accord : analytics_Storage=granted, ad_Storage=denied, avec les clés exactes de consentv2. Le signal est mis dans la file officielle avant la requête du tag. Pas d’API identify, identifiant de client, tag de visiteur, événement personnalisé ni Microsoft Ads/UET ajouté. Un contrôleur unique évite de réinjecter le tag lors des changements de route. Clarity gère les navigations SPA ordinaires via son mécanisme History ; usePathname réévalue également l’éligibilité au chargement.

## Consentement et interface

- « Tout accepter », « Tout refuser » et « Personnaliser » au même niveau ; acceptation et refus ont exactement le même style et une surface comparable.
- Nécessaire : mémorisation du choix uniquement. Facultatif : mesure d’audience et analyse comportementale Microsoft Clarity. La finalité facultative est décochée lors d’un premier choix.
- Le choix et le refus sont stockés sous azur-laser-consent-v1, avec version, booléen, date de décision et expiration après six mois calendaires. Ni nom ni e-mail ni identifiant publicitaire. L’expiration n’est pas repoussée par la navigation ; elle est réévaluée au chargement, au retour au premier plan et avec une minuterie bornée pour un onglet laissé ouvert.
- Le choix est partagé entre onglets via storage ; un changement local notifie les composants via un événement interne, sans appel réseau.
- « Gestion des cookies » dans le footer ouvre le même gestionnaire ; contrôle aussi disponible sur la politique des cookies. Fermer sans modifier un choix existant ne vaut pas nouvel accord.
- Si le stockage ne permet pas de mémoriser le choix, aucun nouvel accord n’est appliqué par le gestionnaire et un message explicite est affiché. Une suppression manuelle des données du navigateur peut faire réapparaître le bandeau.
- Bandeau non modal, sans voile bloquant : noir/bleu nuit, texte blanc, boutons bleus identiques, bordure fine, grille flexible et hauteur bornée avec défilement interne sur petit écran. Focus ramené au contrôle d’origine après un choix, titre focalisé lors d’une ouverture volontaire, contrôles étiquetés et focus visible.

La préférence locale est une trace technique de choix, pas un registre centralisé de preuve de consentement. Aucun serveur de preuve ou identifiant de visiteur n’est ajouté. Conserver cette version du bandeau et sa documentation ; réévaluer les exigences de preuve et changer la version du choix si les finalités ou destinataires changent substantiellement.

## Retrait et navigation sensible

Le retrait appelle consentv2 avec les deux stockages denied, puis stop ; supprime le tag et tente l’effacement des cookies propriétaires _clck et _clsk accessibles, sur le domaine courant et le domaine parent, ainsi que les chemins accessibles. Les autres cookies ne sont pas effacés indistinctement.

Si le tag avait été demandé, la page est rechargée après enregistrement du refus. Ce nouveau document ne charge plus Clarity ; le simple retrait d’une balise script ou un refus de cookies seul ne suffiraient pas à désinstaller les observateurs d’un SDK déjà exécuté. Les requêtes déjà parties ne peuvent pas être annulées rétroactivement ; les cookies HttpOnly et ceux des domaines Microsoft ne sont pas supprimables depuis le domaine AZUR LASER. Le retrait n’efface pas automatiquement les données déjà reçues par Microsoft.

Une fois une instance arrêtée, une nouvelle acceptation nécessite aussi un document neuf. Des gardes installées avant le tag traitent les liens internes, pushState, replaceState, popstate et le retour depuis le cache de navigation. Les transitions sensibles arrêtent l’instance puis passent par une navigation complète. Les pages commerciales ordinaires restent navigables en SPA avec un seul tag ; il n’est pas prétendu que toutes les transitions restent sans rechargement.

## Protection des données

Masquage explicite data-clarity-mask sur la racine HTML, avant toute exécution de Clarity, et sur les deux formulaires. Aucune règle data-clarity-unmask n’est ajoutée. Le masquage conserve la structure utile à la compréhension de la navigation, mais ne constitue pas une anonymisation de toutes les métadonnées techniques.

Par précaution, le suivi est entièrement exclu de /contact, /mentions-legales et /zone-intervention, même après accord. Cette exception à la couverture globale évite d’enregistrer les pages de saisie, photos, descriptions et l’adresse du siège ; les deux pages départementales et autres pages commerciales éligibles restent suivables. Une liste fermée de chemins publics publiés est transmise au composant, pas l’objet administratif de l’entreprise.

Les URL contenant une recherche ou un fragment, les chemins non reconnus et les référents contenant des paramètres/fragments ou un chemin externe non reconnu empêchent le chargement. Aucune valeur d’URL utilisateur n’est copiée dans un événement personnalisé. Le tag est demandé avec referrerPolicy=no-referrer. Ces restrictions peuvent réduire les sessions mesurées, notamment après un référent sensible ; elles ne modifient pas les canoniques ni le contenu des pages.

Les champs du devis, noms/prénoms, e-mails, téléphones, localisation, descriptions et pièces jointes ne font l’objet d’aucun appel à Clarity par le code. Leur exclusion et le masquage doivent encore être confirmés sur une vraie session du projet, et après toute évolution du SDK ou des pages. Ne jamais placer de données confidentielles dans CSS, URLs, attributs de lien ou identifiants DOM : un masquage de texte ne constitue pas un nettoyage universel de ces supports.

## Pages légales et conservation

La politique de confidentialité inclut le service, la base du consentement, les finalités, données, destinataires, limites, conservation et transferts. Une page /politique-cookies décrit les choix, cookies connus, durées, retrait et droits avec contact@azurlaser.fr. Elle est accessible depuis le footer, en noindex follow, sans modification du sitemap demandé.

La documentation consultée indique 30 jours pour les enregistrements et jusqu’à neuf mois pour les données de clics, cartes de chaleur et certaines sessions conservées. Ces durées sont distinctes des six mois de préférence locale. La liste publique des cookies est expliquée, mais leurs durées effectives ne sont pas inventées : elles sont à relever dans le navigateur sur le projet configuré. Les conditions du compte et les traitements de Microsoft doivent être vérifiés ; Microsoft n’est pas présenté sans preuve comme un simple sous-traitant.

## Réglages à effectuer ou vérifier dans Clarity avant publication

1. Vérifier que zrkywsv07n est bien le projet du domaine www.azurlaser.fr et qu’aucune autre intégration du tag (GTM, UET, outil CMS) ne crée un doublon.
2. Activer/vérifier le mode exigeant le consentement, conformément à Consent Management et ConsentV2. Le refus reste néanmoins un blocage du script dans notre code, pas un usage du mode sans cookies.
3. Settings > Masking : sélectionner Strict ; supprimer toute règle d’unmask, vérifier la racine et les formulaires. L’attribut de masquage global existe déjà dans le code ; le réglage de compte constitue une protection complémentaire. Les changements de masquage ne sont pas rétroactifs et peuvent demander un délai de propagation.
4. Ne pas activer d’intégration Microsoft Ads/UET, fonctionnalité publicitaire, partage de sessions public ou accès élargi non nécessaire. Vérifier les réglages réellement disponibles plutôt que supposer un bouton de partage universel. Le consentement publicitaire envoyé par le code reste denied.
5. Vérifier les accès autorisés, les sessions conservées/favorites, les conditions Microsoft, les durées, pays de traitement et garanties applicables. Ne pas affirmer que le traitement est limité à l’Union européenne.
6. Réaliser la recette navigateur ci-dessous avec des données fictives et vérifier un enregistrement masqué dans Clarity avant la mise en production autorisée. Aucune donnée réelle d’un client ne doit servir à ce test.

Ces opérations externes n’ont pas été réalisées et ne sont pas présentées comme déjà configurées.

## Tests réalisés

| Scénario | Contrôle effectué | Résultat / limite |
| --- | --- | --- |
| Première visite | Contrôleur réel dans DOM/réseau simulés ; HTML serveur | Aucun tag/commande/requête simulée, aucune balise ou précharge fournisseur dans le HTML |
| Accord explicite | Stockage valide puis bootstrap | Un seul tag du bon projet, V2 analytics accordé / publicité refusée avant chargement |
| Refus | Choix false | Aucun tag inséré |
| Personnalisation nécessaire seule | Choix false de la finalité | Aucun tag inséré ; clic réel d’interface non validé |
| Choix conservé et rechargement | Nouveau contrôleur et préférence conservée | Accord charge une seule fois ; refus ne charge pas |
| Expiration / intégrité | Fin de mois, expiration exacte, enregistrement invalide/futur/trop long | Refus de charger en cas d’accord invalide ; six mois calendaires vérifiés |
| Retrait | Commandes SDK simulées et cookies du domaine simulés | V2 denied, stop, suppression ciblée du tag et des cookies, pas de réactivation silencieuse |
| Navigation ordinaire | pushState/replaceState réels du module dans une fenêtre simulée | Pas de tag supplémentaire ni événement personnalisé |
| URL sensible | Navigation vers contact ou URL avec données | Arrêt avant mise à jour de l’URL par le contrôleur ; navigation complète demandée |
| Référent sensible | Paramètres personnels fictifs | Aucun tag inséré |
| Autre onglet / retour cache | Préférence changée et événement simulé | Consentement revérifié et arrêt/rechargement demandé |
| Mobile / rendu / SDK réel | Navigateur indisponible | Non validés, à faire avant publication |

scripts/verify-clarity.mjs : 21 scénarios déterministes passent contre les modules TypeScript effectifs, sans dépendance de test supplémentaire et sans envoyer de télémétrie Microsoft. Le DOM, le réseau et le SDK sont simulés : ce n’est pas une capture de trafic d’un vrai navigateur ni une validation des réglages Microsoft.

Recette HTTP : 25 pages en 200, 23 entrées sitemap conservées, 46 brouillons en 404, zéro page orpheline, métadonnées et H1 uniques, 52 ressources optimisées/CSS/JS accessibles ; tests de préremplissage du contact et du fichier Google inchangé. Les neuf pages historiques et les 18 scénarios de validation du formulaire passent ; aucun envoi e-mail n’est effectué.

npm run lint et npm run build réussis, compilation et TypeScript compris. L’avertissement Next.js déjà présent concernant pnpm-workspace.yaml hors du dépôt est non bloquant. git diff --check ne signale pas d’erreur ; Git peut signaler une normalisation LF/CRLF.

Le service de contrôle navigateur rapporte encore « The browser access host is unavailable ». Les clics réels du bandeau, absence de requêtes Microsoft dans un vrai navigateur, cookies effectivement déposés, protection dans les enregistrements réels, rendu sur mobile/tablette/ordinateur, console JS et Core Web Vitals ne sont donc pas annoncés comme validés. Aucune absence totale d’impact de performance du SDK tiers n’est promise.

## Recette navigateur restant à effectuer

Dans un profil neuf, ouvrir Réseau avec conservation des requêtes, filtrer clarity/bing/Microsoft, observer la première visite, refuser puis recharger : aucune requête liée à Clarity ne doit apparaître. Personnaliser avec audience décochée doit donner le même résultat. Accepter : un seul tag zrkywsv07n doit être chargé, publicité denied. Naviguer entre pages commerciales et contrôler l’absence de doublon.

Sur contact, mentions et recherche de commune, et sur une URL portant une donnée fictive en paramètre, vérifier l’absence de chargement après un accès direct et après navigation depuis une page suivie. Utiliser uniquement des valeurs fictives pour tester le masquage ; aucune photo ou coordonnée réelle de client. Retirer depuis le footer, contrôler le rechargement, la préférence false et la suppression des cookies propriétaires accessibles, puis l’absence de nouvelles requêtes lors des prochaines pages. Vérifier les limites sur cookies tiers et requêtes déjà envoyées.

Tester au clavier et à 390, 768 et 1440 px, vérifier que les boutons acceptation/refus sont aussi accessibles, que le panneau reste défilable et que le site reste utilisable. Vérifier dans Clarity que les textes/formulaires sont masqués et que les pages exclues n’ont pas été enregistrées. Mesurer les performances avec et sans accord, sans confondre temps HTTP local et LCP/CLS/INP.

## Fichiers de cette intervention

- app/layout.tsx : gestionnaire global, liste de chemins publics et masquage racine ; métadonnées inchangées.
- components/analytics/consent-manager.tsx : interface, stockage, expiration, modification et retrait.
- components/analytics/consent.module.css : styles isolés et responsive.
- components/analytics/cookie-settings-button.tsx : contrôle réutilisable du footer et de la politique.
- lib/analytics/consent.ts : version, projet, durée, validation et règles URL/référent.
- lib/analytics/clarity.ts : bootstrap officiel, singleton, ConsentV2, arrêt, effacement et gardes de navigation.
- components/layout/footer.tsx : politique et gestion des cookies, autres liens conservés.
- components/contact/contact-form.tsx et components/intervention/intervention-explorer.tsx : attribut de masquage uniquement pour cette intervention ; fonctionnalités conservées.
- app/politique-confidentialite/page.tsx et components/analytics/clarity-privacy.tsx : informations Clarity et correction de l’ancienne absence de traceur annoncée.
- app/politique-cookies/page.tsx : nouvelle politique, noindex follow, hors sitemap.
- scripts/verify-clarity.mjs : tests déterministes ; scripts/verify-seo.mjs adapté à la page légale supplémentaire.
- lib/seo/verification.json : résultats du contrôle HTTP relancé, sans changement de contenu SEO.
- README.md et COMPTE_RENDU_CLARITY.md : maintenance et présent rapport.

Aucune photographie, donnée de réalisation, logo, slider, animation, page de contenu SEO, métadonnée SEO existante, règle robots, sitemap ou fichier Google n’est modifié par l’intégration Clarity. Les différences SEO visibles dans git status préexistaient à cette demande et n’ont pas été annulées.

## Maintenance

Contrôles locaux : node scripts/verify-clarity.mjs ; npm run lint ; npm run build ; npm run start -- --port 3100, puis node scripts/verify-seo.mjs et node scripts/verify-site.mjs (messagerie désactivée et instance fraîche pour les limites de requêtes). Les chemins publics viennent du registre des pages publiées ; tout nouveau formulaire ou contenu sensible doit être examiné et exclu avant ajout au suivi. Une refonte du gestionnaire ou une nouvelle version du SDK nécessite la reprise des contrôles réseau et de masquage.

## Références officielles consultées

- ConsentV2 : https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
- Consentement / publicité : https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management
- Masquage : https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
- API stop et cycle SPA, source Microsoft : https://github.com/microsoft/clarity/blob/master/packages/clarity-js/src/clarity.ts et https://github.com/microsoft/clarity/blob/master/packages/clarity-js/src/core/history.ts
- Cookies : https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies
- Conservation : https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
- FAQ / données : https://learn.microsoft.com/en-us/clarity/faq et https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data
- Confidentialité Microsoft : https://privacy.microsoft.com/fr-fr/privacystatement
- CNIL : https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/comment-mettre-mon-site-web-en-conformite

Ces choix techniques et informations ne constituent pas une certification générale de conformité de l’activité ou des conditions contractuelles de Microsoft.

### Origine de la recette réelle

Le chargement est limité à l’origine officielle https://www.azurlaser.fr. Une page ouverte sur localhost ou un autre domaine de prévisualisation ne déclenche pas le tag, même après accord. Les tests déterministes simulent cette origine officielle ; les seuls contrôles HTTP locaux ne prouvent donc pas le chargement effectif après acceptation. La recette réseau complète doit être réalisée sur l’origine canonique après un déploiement autorisé, ou dans un environnement contrôlé qui reproduit cette origine et TLS sans modification de production. Aucun domaine externe n’a été ajouté aux autorisations ici.
