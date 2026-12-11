# Domaine officiel et vérification Vercel / DNS

Vérification publique effectuée le 11 décembre 2026. Aucune modification du DNS, du compte Vercel ni aucun déploiement n’ont été réalisés.

## Domaine de référence du projet

`https://www.azurlaser.fr` est l’URL unique de référence dans `lib/company.ts`. Les métadonnées (metadataBase, canonical, Open Graph), données Schema.org, sitemap et robots utilisent cette configuration. Le site officiel est également indiqué avec cette URL dans les mentions légales et la politique de confidentialité. L’adresse de contact reste `contact@azurlaser.fr`.

La vérification d’origine du formulaire en production utilise automatiquement cette même URL ; les tests HTTP ont été adaptés à l’origine avec www.

## Réponses observées en production

| URL testée | Réponse | Destination |
| --- | --- | --- |
| `https://azurlaser.fr/` | 308 permanente | `https://www.azurlaser.fr/` |
| `https://azurlaser.fr/contact?demande=professionnel` | 308 permanente | `https://www.azurlaser.fr/contact?demande=professionnel` |
| `https://www.azurlaser.fr/` | 200 | Page servie par Vercel |
| `https://www.azurlaser.fr/contact` | 200 | Page servie par Vercel |
| `http://www.azurlaser.fr/` | 308 permanente | `https://www.azurlaser.fr/` |
| `http://azurlaser.fr/` | 308 permanente | `https://azurlaser.fr/`, puis 308 vers www |

Le chemin et le paramètre de demande testés sont conservés. Aucun retour de www vers le domaine racine n’a été observé pour les URL HTTPS contrôlées. La redirection est déjà assurée en amont par Vercel ; aucune règle redondante dans Next.js n’a été ajoutée. Les changements SEO locaux ne seront visibles en production qu’après le déploiement autorisé.

## DNS observé

| Enregistrement | Valeur observée |
| --- | --- |
| A `azurlaser.fr` | `216.198.79.1` |
| CNAME `www.azurlaser.fr` | `6a3f47d704cbba94.vercel-dns-017.com` |
| NS | `ns1117.ui-dns.de`, `ns1126.ui-dns.org`, `ns1035.ui-dns.biz`, `ns1119.ui-dns.com` |

Le CNAME et les en-têtes HTTP Server / X-Vercel confirment un service web Vercel. Les serveurs DNS utilisent ui-dns ; cela ne prouve pas l’identité du titulaire du contrat ni le registrar. Les coordonnées légales exactes du cocontractant et les documents de sous-traitance restent à confirmer pour compléter les pages légales.

**Aucune modification DNS nécessaire n’a été identifiée pour le routage web demandé.** Conserver les MX et enregistrements TXT de messagerie (SPF, DKIM, DMARC) ; la présente vérification ne les modifie pas et ne certifie pas la réception de la boîte e-mail.

## Configuration du compte Vercel

Aucun connecteur Vercel ni CLI authentifiée disponible, et aucun rattachement `.vercel` local : le tableau de bord privé n’a pas été inspecté. Les contrôles portent sur les réponses de production et le DNS public, pas sur tous les paramètres internes du compte.

Dans le projet Vercel, conserver/vérifier :

- `www.azurlaser.fr` rattaché à l’environnement Production, avec certificat valide et configuration de domaine valide.
- `azurlaser.fr` rattaché au même projet et redirigé en 308 vers `www.azurlaser.fr`.
- Les valeurs DNS exactes affichées pour ce projet concordent avec celles de la zone. Vercel fournit des cibles pouvant être propres au projet : ne pas remplacer le CNAME observé par une valeur générique copiée d’un exemple.
- Absence d’une règle inverse ou de redirections contradictoires dans un autre service.

La réponse HTTPS observée fonctionne sans désactivation de la vérification TLS. Aucune action sur le compte n’est requise d’après les contrôles publics effectués.

## Références Vercel

- Configuration d’un domaine : https://vercel.com/docs/domains/set-up-custom-domain
- Domaines et redirections : https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting
- Vérification des enregistrements : https://vercel.com/docs/domains/troubleshooting
