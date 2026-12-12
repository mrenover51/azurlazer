# Comparatif et diagnostic mobile — 12 décembre 2026

## Modifications

- `components/commercial-sections.tsx` : remplacement des cartes de choix par un tableau HTML à trois colonnes, avec les douze applications demandées et le titre « Quelle technique pour votre projet ? ».
- `components/technology-comparison.module.css` : styles isolés, fond bleu nuit, bordures bleu électrique, texte blanc, alternance de lignes et icônes SVG sobres. Colonnes conservées sur mobile, largeurs fixes proportionnelles et retours à la ligne autorisés. Icônes placées au-dessus du texte sous 768 px. Police du tableau : 15 px sur ordinateur, 14 px sur mobile, 13 px sous 375 px (en-têtes : 12 px).
- Ajout du texte de conseil demandé et du bouton « Demander un devis » vers `/contact`.
- Accessibilité : vrai tableau avec légende, en-têtes de colonnes et de lignes (`scope`), explication associée par `aria-describedby`, indicateurs textuels indépendants des couleurs, SVG décoratifs masqués aux lecteurs d’écran.
- `scripts/diagnose-navigation.mjs` : diagnostic HTTP reproductible, sans modification du site distant. Vérifie les codes, chaînes de redirection, chemins finaux, H1 et canoniques avec trois user-agents.
- Le présent compte rendu.

## Pertinence technique

Les niveaux sont des repères indicatifs soumis à examen et essai, sans promesse de compatibilité universelle. Le laser est conditionnel pour le bois et le mobilier ; l’aérogommage reste soumis au choix de l’abrasif, de la pression et à l’état du bois. Les portes et escaliers peuvent comporter différents matériaux : laser conditionnel et aérogommage « Adapté ». Pierre et brique, surfaces délicates et pièces nautiques sont conditionnelles pour les deux méthodes. L’aérogommage est conditionnel pour les pièces mécaniques, compte tenu des tolérances, organes et résidus abrasifs. L’accessibilité des reliefs et les revêtements doivent être examinés sur fonte et ferronneries. Pour les grandes surfaces, rendement, accès et revêtement sont déterminants.

Une note sous le tableau explicite ces limites. Les photos existantes restent dans les sections voisines ; aucune photo répétée dans le tableau pour préserver sa lisibilité.

Sources techniques consultées :

- National Park Service, risques des nettoyages abrasifs sur bois et maçonnerie : https://www.nps.gov/orgs/1739/upload/preservation-brief-06-abrasive-cleaning.pdf
- COST G7, paramètres et limites du nettoyage laser de la pierre : https://www.science4heritage.org/COSTG7/booklet/chapters/stone.htm
- Beamlux, compatibilité du nettoyage laser et essais sur bois : https://www.beamlux.de/en/faq

Ces sources étayent les précautions ; elles ne certifient pas les réglages ni le matériel spécifique d’AZUR LASER.

## Diagnostic de l’accueil mobile

**Anomalie non reproduite dans les tests HTTP et la revue du code. Aucune cause identifiée. Aucune correction de routage appliquée.**

Tests publics : 2 domaines × 3 user-agents × 6 chemins = **36 scénarios réussis**.

| Adresse | Résultat pour ordinateur, Safari iOS et Chrome Android simulés |
| --- | --- |
| `https://www.azurlaser.fr/` | 200, H1 « AZUR LASER », chemin servi `/`, canonique de l’accueil |
| `https://azurlaser.fr/` | 308 vers `https://www.azurlaser.fr/`, puis même accueil en 200 |

Les six chemins testés pour chaque domaine et chaque user-agent : `/`, `/aerogommage`, `/decapage-laser`, `/prestations`, `/prestations/decapage-volets-bois`, `/zone-intervention/var`. Les liens directs aboutissent tous au chemin demandé. Le passage au domaine www préserve le chemin.

Les mêmes six chemins ont aussi été testés sur le build local avec les trois user-agents : **18 scénarios réussis**.

Revue du code et des artefacts :

- `app/page.tsx` rend bien l’accueil avec Hero et sections commerciales.
- `next.config.ts` ne définit aucune redirection ni réécriture.
- Aucun middleware, proxy ou `vercel.json` dans les sources du projet ; aucun dossier `.vercel` local.
- Manifeste du build : aucune réécriture ; uniquement la normalisation Next.js des slashs finaux. Manifeste middleware vide.
- Logo : lien `/` dans `components/header.tsx`.
- Menus ordinateur et mobile : tableau partagé `lib/navigation.ts`, « ACCUEIL » vers `/`, Aérogommage vers `/aerogommage`.
- Aucun `router.push` / `router.replace`, aucune navigation conditionnée par largeur ou user-agent trouvée dans le code applicatif.
- Effets React et gestion Clarity examinés : rechargement de l’URL courante ou navigation vers la destination demandée pour respecter le consentement, sans destination forcée vers l’aérogommage.
- Manifeste web : `start_url` vaut `/`. Aucun service worker applicatif trouvé.
- Les canoniques des six chemins testés correspondent à leur URL sur le domaine www.
- Les réponses Vercel observées ne présentent aucune redirection mobile spécifique. Les paramètres privés du tableau de bord Vercel ne sont pas accessibles dans cette session : leur configuration complète n’a pas été inspectée.

Reproduction : `node scripts/diagnose-navigation.mjs`. Pour un serveur local : définir `TEST_SITE_URL=http://localhost:3100` avant la commande.

**Limite : les user-agents HTTP ne constituent pas une exécution de Safari iOS ou Chrome Android.** Le navigateur de test n’a pas pu être ouvert : outil indisponible, message « The browser access host is unavailable ». Les clics réels du menu, l’hydratation et les retours depuis l’historique sur téléphone restent à contrôler. Aucun comportement de cache, favori ou navigateur n’est désigné comme cause sans preuve.

## Tests et préservation

| Contrôle | Résultat |
| --- | --- |
| `npm run lint` | Réussi |
| `npm run build` | Réussi, compilation et TypeScript valides, 32 pages générées |
| Avertissement build | Next.js ignore le `pnpm-workspace.yaml` situé dans `C:\Users\slide`, hors dépôt ; build terminé normalement |
| `node scripts/verify-seo.mjs` | Réussi : 25 pages, 23 URL indexables, 46 pages planifiées en 404, aucune page orpheline, 25 titres/descriptions/H1 uniques |
| Ressources SEO | 52 ressources accessibles ; sitemap, canoniques, données structurées, validation Google exacte et préremplissage du formulaire contrôlés par le script existant |
| `git status` | Exécuté ; changements limités aux quatre fichiers décrits ici, aucun changement initial dans le dépôt |

Le fichier de résultats SEO existant a été préservé à l’identique après exécution du script. Aucun envoi de formulaire ni message externe effectué.

Logo, favicon, photographies, sliders et encadrements, animations, pages SEO, sitemap, données structurées, fichiers Google/Bing, Clarity, consentement et formulaires n’ont pas été modifiés. Aucune intégration IndexNow trouvée dans `app`, `lib` ou `scripts` ; aucune ajoutée. Les vérifications Google/Bing dans leurs consoles privées et les données de mesure Clarity ne sont pas accessibles ici.

## Validation responsive restant à effectuer

La structure CSS prévoit trois colonnes sans largeur minimale imposée et adapte les espacements aux petits écrans. Cela ne remplace pas un contrôle du rendu réel ni une mesure de débordement.

| Largeur | Statut visuel |
| --- | --- |
| 320 px | À tester — navigateur indisponible |
| 375 px | À tester — navigateur indisponible |
| 390 px | À tester — navigateur indisponible |
| 430 px | À tester — navigateur indisponible |
| 768 px | À tester — navigateur indisponible |
| 1024 px | À tester — navigateur indisponible |
| 1440 px | À tester — navigateur indisponible |
| 1920 px | À tester — navigateur indisponible |

À chacune de ces largeurs : vérifier les trois colonnes, le texte complet, l’absence de débordement horizontal du tableau et de la page, les en-têtes, le bouton devis et la navigation. Sur Safari iOS et Chrome Android : ouvrir explicitement les deux racines, puis les liens directs, utiliser le logo et le menu Accueil depuis Aérogommage, et tester retour/rechargement.

**Aucun push ni déploiement effectué. Validation visuelle nécessaire avant mise en production.**

## Ajout du fond laser animé — 12 décembre 2026

Cette intervention complète les modifications ci-dessus et ajoute deux fichiers :

- `components/laser-animated-background.tsx` : composant réutilisable `LaserAnimatedBackground`, qui reçoit son contenu dans `children`, une `className`, une option `subtle` pour réduire l’intensité et une option `enabled={false}` pour désactiver l’animation et son bouton. Chaque instance dispose d’un bouton de désactivation/réactivation accessible au clavier. Le choix reste local à l’instance pendant son montage, sans stockage ni cookie.
- `components/laser-animated-background.module.css` : texture métallique par dégradés CSS, faisceau horizontal fin bleu électrique, halo diffus et illumination locale. Aller-retour vertical continu en 12 secondes, sans clignotement, particules, vidéo ni dépendance supplémentaire.

Intégration dans `TechnologyChooser` de `components/commercial-sections.tsx`. Le tableau reste sémantique et rendu côté serveur ; le composant client enveloppant gère uniquement la visibilité et le bouton. Le CSS du comparatif conserve une couche sombre derrière les cellules pour atténuer la lumière sous les textes. Les photographies et sliders ne sont pas modifiés. L’effet est concentré sur le comparatif ; les extrémités sombres assurent la transition avec les sections voisines. Le mode `subtle` est disponible pour une réutilisation future.

Mesures de performance et d’accessibilité intégrées :

- Animation CSS de `transform` uniquement ; texture, gradients et ombres restent fixes dans le calque déplacé. Aucun calcul à chaque image, écouteur de défilement, filtre animé ni ressource réseau ajoutée.
- `IntersectionObserver` suspend le mouvement hors écran ; l’événement `visibilitychange` le suspend également quand l’onglet est masqué. Les abonnements sont nettoyés au démontage. Sans IntersectionObserver, le fond reste statique.
- Animation initialement en pause jusqu’à confirmation de visibilité.
- Intensité réduite à 1024 px puis 767 px ; faisceau de 1 px sur mobile.
- `prefers-reduced-motion: reduce` supprime le balayage et masque sa commande devenue inutile ; la texture statique subsiste.
- Calque décoratif masqué aux lecteurs d’écran, sans interception des clics ; bouton avec état `aria-pressed` et focus visible.

Vérifications après cet ajout : `npm run lint`, `npm run build`, `git diff --check` réussis ; `git status` exécuté. L’avertissement de workspace externe reste identique. Aucun changement de routage : le constat précédent d’anomalie mobile non reproduite reste applicable ; aucune correction de navigation n’avait été nécessaire ni ajoutée.

Nouvelle tentative d’accès au navigateur : l’inventaire signale toujours « The browser access host is unavailable ». Le rendu de l’animation, sa pause/reprise et les Core Web Vitals n’ont donc pas été mesurés dans un navigateur. Les précautions de performance ci-dessus sont des choix d’implémentation, pas une garantie chiffrée. Les vérifications visuelles aux huit largeurs restent à effectuer avant validation. Aucun push ni déploiement.
