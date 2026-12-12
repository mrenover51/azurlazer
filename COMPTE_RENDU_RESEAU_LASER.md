# Réseau laser sur l’accueil — 12 décembre 2026

## Réalisation locale

- Nouveau composant client `components/laser-network-background.tsx` : un seul canvas 2D fixé à la taille du viewport, intégré uniquement à la page d’accueil par `app/page.tsx`. Les contenus restent des composants serveur passés dans `children`.
- Nouveau `components/laser-network-background.module.css` : superposition derrière les contenus, `pointer-events: none`, fond statique noir/bleu nuit, transparences limitées aux sections compatibles de l’accueil. Aucun style global des autres pages n’est modifié.
- Points techniques carrés avec halos discrets, déplacements lents, faisceaux bleus fins, apparition/disparition selon la distance et impulsions lumineuses progressives. Pas d’étoiles, de particules projetées ni de couleurs multicolores.
- Interaction passive à la souris sur ordinateur avec pointeur fin et largeur supérieure à 1024 px : attraction légère et connexions locales. Aucune interception des clics, aucun événement tactile bloquant.
- Bouton « Désactiver le réseau laser » en fin de contenu de l’accueil. L’état reste local au montage du composant ; aucun cookie ni stockage ajouté. Le balayage du comparatif conserve sa commande indépendante.

## Configuration

| Propriété | Défaut | Rôle |
| --- | --- | --- |
| `pointCount` | 46 | Nombre maximal demandé, réduit selon la surface et l’appareil, plafonné à 80 |
| `speed` | 7 | Vitesse en pixels CSS par seconde, modulée par la profondeur |
| `connectionDistance` | 210 | Distance maximale en pixels CSS, limitée à 150 sur mobile |
| `beamWidth` | 0.7 | Épaisseur en pixels CSS |
| `intensity` | 0.75 | Intensité des points et connexions |
| `color` | `#168fff` | Couleur Canvas compatible |
| `opacity` | 0.7 | Opacité générale du canvas |
| `interactionStrength` | 0.14 | Force d’attraction et intensité des connexions au curseur ; 0 pour désactiver |
| `pulseFrequency` | 0.18 | Fréquence de cycle des impulsions par connexion en Hz ; 0 pour désactiver |
| `enabled` | true | false laisse uniquement le fond statique et masque la commande |

Exemple : `<LaserNetworkBackground pointCount={38} speed={5} opacity={0.6}>…</LaserNetworkBackground>`.

## Performance, accessibilité et préservation

- Boucle `requestAnimationFrame` plafonnée à 30 dessins par seconde, sans mise à jour React par image.
- Nombre de points proportionnel à la surface visible ; réduction supplémentaire sur tablette et mobile. Quatre connexions sortantes au maximum par point ; deux impulsions simultanées sur mobile et cinq sur les autres écrans.
- Résolution interne limitée à un ratio de pixels de 1.25 sur mobile et 1.5 ailleurs. Le canvas reste à la taille du viewport, jamais à la hauteur totale du document.
- Suspension réelle de la boucle lorsque l’onglet est masqué, quand l’accueil sort de l’écran, lors d’une désactivation ou si le mouvement réduit est demandé. Reprise avec remise à zéro du delta temporel pour éviter les sauts.
- `prefers-reduced-motion` masque le canvas et laisse le dégradé statique. Même remplacement si Canvas 2D ou IntersectionObserver ne sont pas disponibles.
- Nettoyage de la boucle, de l’observateur et des écouteurs au démontage ou changement de paramètres. Position aléatoire calculée uniquement après montage pour éviter les différences d’hydratation.
- Canvas décoratif masqué aux lecteurs d’écran ; commande clavier avec état `aria-pressed` et focus visible.
- Aucun ajout de bibliothèque, vidéo, image ni appel réseau pour l’animation. Aucun suivi du curseur transmis ou stocké.
- Hero, photographies, sliders, contenus, formulaires, tableau comparatif et balayage précédent conservés. Routage, métadonnées, sitemap et intégrations SEO/consentement inchangés.

## Vérifications et limites

- `npm run lint` : réussi.
- `npm run build` : réussi ; compilation TypeScript et génération des 32 pages. Avertissement préexistant sur le workspace pnpm extérieur au dépôt, sans échec.
- `git status` : exécuté, travail local non commité. Les modifications précédentes sont conservées.
- Diagnostic HTTP local après intégration : 18 scénarios réussis (six chemins avec les user-agents ordinateur, Safari iOS et Chrome Android), sans changement de chemin inattendu ; H1 et canoniques valides. Cela ne remplace pas un test de ces navigateurs sur appareil réel.
- Chrome natif sur `http://localhost:3000/` : page chargée et nouvelle commande du réseau présente dans l’arbre d’accessibilité. Une capture a permis de vérifier le Hero et les photos des prestations dans la fenêtre disponible (960 × 1032 pixels, zoom Chrome préexistant de 67 %). Cette vue ne constitue pas un test à une largeur CSS exacte. Après cette observation, l’intensité du réseau a été légèrement renforcée ; le réglage final n’a pas pu être recapturé.
- L’outil d’accès aux onglets reste indisponible. Le contrôle natif de défilement a ensuite échoué avec « Cannot call write after a stream was destroyed ». Aucune capture exportée au dépôt.
- Contrôles sur tablette/smartphone, huit largeurs du compte rendu précédent, pause/reprise et interaction dans le navigateur : **restent à effectuer**. Aucun résultat de fluidité, d’absence de débordement à toutes les tailles ou de Core Web Vitals n’est affirmé sans mesure.

Avant production : contrôler les trois formats, les textes et boutons, le réseau en mouvement et à l’arrêt, le mouvement réduit, le retour d’onglet masqué, l’interaction souris, les sliders et les liens ; mesurer les performances sur un téléphone représentatif.

**Aucun commit, push ni déploiement. Validation visuelle attendue.**

## Renforcement de la visibilité

Le composant existant a été conservé. Les valeurs par défaut sont désormais centralisées dans `components/laser-network-config.ts`, qui fait référence pour les réglages actuels (les valeurs du tableau historique ci-dessus décrivent la première version).

- Gain lumineux des connexions : ×2,25 avant plafonnement des canaux alpha, soit +125 % dans le calcul du tracé. Ce coefficient n’est pas une mesure photométrique du résultat à l’écran.
- Opacité canvas : 0,70 → 0,92 ; épaisseur des faisceaux : 0,70 → 1,05 px CSS.
- Densité nominale : 46 → 54 points ; seuil de connexion : 210 → 290 px. Sur mobile : seuil 150 → 240 px, minimum de 12 points (dans la limite du nombre configuré).
- Bleu électrique `#008cff`, impulsions et cœurs cyan `#67deff`. Halos des lignes dessinés par un second trait large et transparent, halos des nœuds par deux cercles : pas de flou dynamique coûteux.
- Fréquence des impulsions : 0,18 → 0,32 Hz ; plafond simultané : 4 sur mobile, 9 ailleurs, contre 2 et 5 précédemment.
- Trois paires de points peuvent former des faisceaux plus longs, avec une portée atteignant 72 % de la largeur. Quelques points sont répartis dès le montage pour éviter un réseau initial presque vide sur smartphone.
- Vitesse conservée à 7 ; plafond de rendu à 30 images/s et limites de résolution interne conservés.

### Audit des couches

Le canvas est au niveau 0 du contexte isolé de l’accueil ; le contenu est au niveau 1, les menus restent au-dessus. Aucun masque CSS ne s’applique au canvas. Le problème ne provenait pas d’un z-index négatif du canvas, mais notamment de couches placées devant lui :

- Les fonds de sections atténuaient fortement le réseau (44 % à 72 % d’opacité noire). Ils passent à environ 16 % pour les sections générales et 30 % pour les sections alternées/réalisations.
- Les sections « sur site » et « zone d’intervention » avaient encore des dégradés opaques : modifier uniquement `background-color` ne les supprimait pas. Les déclarations `background` complètes sont maintenant remplacées localement par des dégradés transparents. La démonstration reçoit aussi un dégradé translucide.
- Le Hero avait un fond noir opaque. Son fond seul devient translucide ; la photographie, ses dégradés de contraste et son contenu restent conservés. Sur mobile, où la photographie couvre tout le Hero, son calque reçoit une opacité de 0,82 pour laisser légèrement traverser le réseau, sans changer l’image.
- Les filtres d’opacité supplémentaires de 75 % sur tablette et 60 % sur mobile sont supprimés. La complexité est réduite par la densité et les plafonds de calcul, sans diminuer la luminosité globale du canvas.
- Les fonds des cartes, photographies, sliders et du balayage du comparatif restent protégés ; les retouches de transparence sont limitées à l’accueil par le module CSS.

Après ces retouches : `npm run lint`, `npm run build`, `git diff --check` réussis ; `git status --short` exécuté. L’avertissement préexistant du workspace extérieur reste sans conséquence sur le build. Les garde-fous mouvement réduit, pause hors écran/onglet masqué et désactivation sont conservés. Aucun changement de SEO, navigation, formulaire ou consentement.

Le réglage renforcé n’a pas fait l’objet d’une nouvelle capture ou mesure de performance. La visibilité réelle et la lisibilité doivent être validées visuellement sur les appareils cibles. Aucun commit, push ni déploiement.
