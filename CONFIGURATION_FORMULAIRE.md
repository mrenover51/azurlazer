# Configuration de la messagerie

Le formulaire ne simule aucun envoi. Il reste indisponible par défaut et propose téléphone et e-mail. La route `POST /api/contact` existe et répond 503 à une demande valide tant que l’intégration n’est pas activée.

## Proposition préparée : Resend

Ce prestataire n’est pas présenté comme déjà contractualisé. Aucune création de compte, aucun changement DNS et aucun envoi réel n’ont été réalisés.

1. Valider le choix du prestataire, le contrat de sous-traitance (DPA), ses sous-traitants, les pays de traitement, les garanties de transfert et la durée de conservation des messages et journaux. Compléter la politique de confidentialité.
2. Créer/configurer le compte, authentifier le domaine d’expédition avec les enregistrements DNS fournis par Resend (SPF/DKIM ; vérifier aussi DMARC). Vérifier que la boîte `contact@azurlaser.fr` existe et reçoit effectivement les messages ; le registrar du domaine n’est pas nécessairement son fournisseur.
3. Copier `.env.example` vers `.env.local` pour un essai local, ou renseigner les secrets côté serveur de l’hébergement : `RESEND_API_KEY`, `CONTACT_EMAIL_FROM` (adresse autorisée du domaine authentifié). Aucun préfixe `NEXT_PUBLIC_` pour ces variables.
4. Mettre en place une limitation distribuée des requêtes dans le WAF de l’hébergeur ou une solution équivalente, sur `/api/contact`, avec limite de taille 2,5 Mo et durée maximale de requête adaptée. Le compteur mémoire du code (30 demandes / 10 min par instance et 3 tentatives / e-mail / 10 min après configuration) ne constitue pas une protection distribuée et se réinitialise au redémarrage. Ne pas utiliser un en-tête IP non fiable comme seule identité. Le champ piège et le délai minimum de 3 secondes sont des protections complémentaires, contournables par un robot ciblé.
5. Après ces validations, définir `CONTACT_FORM_ENABLED=true`, redémarrer l’application et tester avec et sans photos dans un environnement contrôlé. La destination est fixée côté serveur à `contact@azurlaser.fr` ; le demandeur est uniquement l’adresse de réponse. Le contenu envoyé est du texte brut, jamais du HTML fourni par l’utilisateur.
6. Vérifier la réception dans la boîte (et les indésirables), les journaux de livraison du prestataire, les réponses, les erreurs, les limites et la délivrabilité. Une réponse API positive indique seulement l’acceptation par le service d’envoi, pas la réception finale. En cas de panne ou de délai dépassé, le site n’affirme pas que la demande a été envoyée.

## Pièces jointes

Maximum 3 photos, 750 000 octets chacune, 2 500 000 octets pour la requête multipart. JPG/JPEG, PNG et WebP uniquement. Vérifications serveur : nombre, taille, extension, MIME et signature binaire ; nom de fichier généré par le serveur. Les contrôles sont indépendants du navigateur. SVG, documents et types incohérents sont refusés. Aucun stockage public ni écriture de pièces sur disque par le code.

La signature binaire n’est pas un décodage complet ni une analyse antivirus. Les métadonnées EXIF ne sont pas supprimées automatiquement. Examiner les fichiers avec des outils à jour ; ajouter un traitement de nettoyage/antivirus si les risques et volumes le nécessitent. Les photos voyagent par le prestataire d’envoi après activation ; limiter leurs droits d’accès et leur conservation dans la messagerie et les sauvegardes.

## Vérification reproductible sans envoi

Avec les variables d’envoi désactivées et une instance de production locale fraîche :

```powershell
npm run build
npm run start -- --port 3100
# Dans un autre terminal :
node scripts/verify-site.mjs
```

Le script vérifie les pages, les liens/ressources internes, SEO, confidentialité et les refus HTTP du formulaire. Il utilise des données fictives et vérifie que le formulaire est désactivé avant ses requêtes. Il déclenche volontairement la limite de requêtes : redémarrer l’instance ou attendre l’expiration de la fenêtre avant de relancer. Il ne valide pas la réception réelle et ne remplace pas un essai visuel du navigateur.

Documentation de l’API utilisée : https://resend.com/docs/api-reference/emails/send-email
