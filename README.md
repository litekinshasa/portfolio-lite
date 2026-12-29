# Site officiel du LITE

Vitrine institutionnelle du **Laboratoire d'Innovation Technologique et Entrepreneuriale**, à Kinshasa, en République démocratique du Congo.

> « Innover aujourd'hui, transformer demain. »

Le dépôt ayant été initialement vide, ce site utilise une architecture statique HTML/CSS/JavaScript sans dépendances à installer. Elle est rapide, déployable sur Vercel et organisée autour d'un catalogue éditorial JSON. Les gabarits affichent dans le navigateur le contenu du catalogue; les pages disposent de métadonnées HTML statiques et le build génère les canoniques, le sitemap et `robots.txt`. Le site ne nécessite ni base de données ni compte administrateur.

## Lancer et construire

Nécessite Node.js 18 ou ultérieur pour le script de build. Aucun `npm install` n'est nécessaire.

```sh
python3 -m http.server 8000
node scripts/build.js
```

Le site de développement se trouve à `http://localhost:8000`. La commande de build valide les collections éditoriales, copie le site dans `dist/`, ajoute les URL canoniques, crée le sitemap XML et configure `robots.txt`.

Pour créer les URL de production et le sitemap local avec le bon domaine :

```sh
SITE_URL=https://votre-domaine.example node scripts/build.js
```

Sur Vercel, renseigner `SITE_URL` avec l'origine publique (par exemple `https://lite.example.org`). À défaut, le build utilise les URL fournies par l'environnement Vercel; le domaine personnalisé doit être configuré pour que les URL du sitemap correspondent à l'URL officielle.

## Contenu et publication

Les informations éditoriales se trouvent dans [`data/site-content.json`](data/site-content.json). Cette configuration centralise identité, coordonnées, vision, mission, expertises, projets, formations, articles, équipe, partenariats et événements. La présentation et les styles sont dans `js/site.js` et `css/site.css`.

Pour publier un contenu :

1. Modifier la collection appropriée dans `data/site-content.json`.
2. Donner à chaque contenu un `slug` unique en minuscules, chiffres et tirets.
3. Compléter les champs nécessaires, vérifier l'exactitude des informations et enregistrer les images approuvées dans `assets/`.
4. Exécuter `node scripts/build.js`, vérifier le résultat puis envoyer les changements sur GitHub.

Les projets peuvent renseigner leur catégorie, leur statut, les problèmes étudiés, les bénéfices confirmés, les fonctionnalités confirmées, les technologies et les captures. Les articles comportent un titre, slug, résumé, catégorie, auteur, date, durée de lecture et des paragraphes en texte brut. Les formations peuvent déclarer leur statut, objectifs, compétences, programme, prérequis, durée, modalité, tarif et prochaine session; elles disposent d'une page détaillée. Pour ajouter de nouveaux contenus, aucune modification de `js/site.js` n'est requise. Le build refuse notamment les slugs invalides ou en doublon, l'absence du projet School Management et les articles ou formations dont les champs obligatoires sont incomplets.

L'architecture actuelle est un **catalogue de fichiers édité via Git**. Il n'existe pas de tableau de bord d'administration, de prévisualisation éditoriale authentifiée, de sauvegarde de formulaire ni de CMS connecté. Pour permettre des mises à jour par des personnes non techniques, il faudra choisir et configurer un CMS (par exemple Sanity ou Payload), un compte de stockage des médias et leurs secrets dans les variables d'environnement Vercel. Aucun service payant ni identifiant secret n'est intégré.

### Quand remplacer les fichiers par un CMS ?

| Option | Atout principal | À prévoir |
| --- | --- | --- |
| JSON versionné dans Git (choix actuel) | Aucun coût de service, changement auditable, déploiement automatique | Les éditeurs doivent utiliser GitHub et suivre les validations du dépôt |
| Sanity | Édition hébergée et prévisualisation éditoriale adaptées à une équipe contenu | Projet Sanity, modèles, accès, règles de publication, variables de connexion et éventuels frais du plan retenu |
| Payload | Modèles et interface d'administration personnalisables, contrôle de l'hébergement | Serveur compatible, base de données, sauvegardes, sécurité des comptes et exploitation continue |

Pour le besoin éditorial courant, Sanity constituerait la transition la plus légère si l'équipe souhaite éditer sans Git. Payload conviendrait davantage si le LITE veut opérer son propre backend ou développer une plateforme métier autour du CMS. Le choix et toute dépense attendent la validation de l'organisation. Le format actuel isole le contenu des gabarits pour faciliter cette migration sans réécrire les pages.

## Pages livrées

- Accueil et présentation institutionnelle.
- Expertises générales et pages détaillées des six domaines.
- Portfolio et page dédiée à School Management.
- Catalogue des formations.
- Catalogue des solutions numériques.
- Actualités, articles et événements (catalogues prêts à alimenter).
- Partenariats et collaborations.
- Contact et page de confidentialité.
- Page 404, métadonnées de page, canonical, Open Graph, sitemap et robots.

Les projets, formations, articles, profils d'équipe et partenariats actuellement inconnus ne sont pas inventés. Les listes concernées restent éditables ou affichent un état vide explicite.

## Contact et données personnelles

Le formulaire applique la validation native des champs, le consentement explicite et un champ honeypot. **Il ne transmet et ne conserve aucun message sur un serveur.** Après avoir renseigné `organization.email` dans `data/site-content.json`, il ouvrira le logiciel de messagerie de la personne qui écrit, avec un message préparé; cette personne doit encore confirmer l'envoi. Pour recevoir des soumissions directement sur le site, une adresse de réception et un prestataire de formulaire côté serveur avec secrets Vercel, protections anti-spam et politique de conservation doivent d'abord être configurés. Le champ honeypot seul ne remplace pas une protection anti-spam côté serveur.

Aucun outil analytique, traceur publicitaire ou pixel tiers n'est activé. Aucun réseau social n'est affiché tant que ses URL officielles ne sont pas renseignées.

## Déploiement Vercel

Le dépôt comprend une configuration Vercel sans dépendance : `node scripts/build.js` produit le site dans `dist/`. Vercel peut construire un aperçu pour une branche ou une demande de fusion et publier les mises à jour après connexion du dépôt, configuration de l'URL officielle et définition de la branche de production.

1. Importer `PrinceSimbi-oss/portfolio-lite` dans un compte Vercel autorisé.
2. Vérifier que la commande de build est `node scripts/build.js` et le dossier de sortie `dist`.
3. Définir `SITE_URL` dans l'environnement de production, si nécessaire.
4. Configurer la branche de production et un domaine appartenant au LITE, si disponible.
5. Vérifier les aperçus, les URL, le sitemap, le formulaire et les métadonnées après déploiement.

Cette configuration ne fournit pas de compte Vercel, de domaine, ni de formulaire backend. Aucun frais ni achat de domaine n'est engagé.

## Informations à valider avant la mise en production

- Logo officiel et charte graphique : aucun fichier de logo n'était dans le dépôt; le monogramme typographique livré est une interprétation provisoire, pas le logo institutionnel.
- Validation par la direction de la vision et de la mission proposées, ainsi que l'histoire et les valeurs officielles.
- Noms et biographies des responsables, membres d'équipe, rôles confirmés et coordonnées.
- Adresse e-mail officielle, téléphone/WhatsApp, adresse physique publiable, réseaux sociaux et domaine public.
- Périmètre, statut actuel, fonctionnalités confirmées, disponibilité, captures, technologies et modalités de démonstration de School Management.
- Formations réellement proposées, programmes, publics, durées, prix, modalités et prochaines sessions.
- Projets et réalisations publiables, statut de chaque réalisation, technologies et résultats documentés.
- Articles, contenus éditoriaux, événements et photographies dont l'utilisation est autorisée.
- Confirmation des partenaires (dont le CEE) et autorisation d'utiliser leurs noms ou marques.
- Mentions légales et politique de confidentialité définitives, validées pour l'organisation et son contexte.
- Confirmation du nom, du propriétaire et de l'URL retenue pour le projet Vercel.

## Qualité et sécurité

Le site utilise des chemins HTTPS, des métadonnées canoniques générées au build, un sitemap basé sur l'URL configurée, une mise en page responsive, la navigation clavier, des états de focus visibles, des préférences de réduction des animations et des en-têtes de sécurité dans `vercel.json`. Il ne charge pas de police ni de bibliothèque depuis un service externe. Une revue manuelle de l'accessibilité et un audit Lighthouse sur le domaine final restent à effectuer.
