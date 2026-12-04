# Site web de 1782 Agro Business

> **Refonte de décembre 2026** : ce site était celui de la Fondation Horizon Solidaire. Il présente désormais
> **1782 AGRO BUSINESS**, entreprise individuelle agricole (cultures, maraîchage, élevage et vente de bétail),
> devise « Entreprendre, investir et agir pour le développement », et son programme d'actions sociales
> **Horizon Solidaire** (initiative de l'entreprise, **pas une fondation enregistrée**).
>
> Pages : `/` accueil, `/qui-sommes-nous` à propos, `/nos-activites` (+ projets et opportunités),
> `/horizon-solidaire` (8 domaines dans `src/content/programmes.ts`, campagnes), `/faire-un-don`, `/activites`
> (réalisations), `/partenaires`, `/transparence`, `/contact`. Anciennes adresses redirigées dans `next.config.ts`.
>
> **Dons** : le formulaire `/faire-un-don` enregistre une **intention de don** (montant, campagne, moyen, nom,
> e-mail, téléphone) et affiche la référence et les coordonnées de versement. **Aucun paiement n'est effectué ni
> simulé.** Virement Coris Bank actif ; Wave et Orange Money s'affichent « Bientôt disponible » tant que
> `mobileMoney.*.number` est vide dans `src/config/donations.ts` (aucune API de paiement branchée : à faire
> seulement avec des identifiants marchands). Les intentions se traitent dans `/admin/promesses` et les dons
> réellement reçus s'inscrivent au registre `/admin/dons`, à part des ventes, sans reçu fiscal.
>
> **Administration** ajoutée : intentions de don, partenaires (affichés seulement avec accord écrit),
> statistiques, rapport financier imprimable en PDF (`/admin/dons/rapport`) et export CSV pour Excel.
>
> **Stack conservée** (Next.js + PostgreSQL Neon + Vercel Blob + CSS simple) plutôt que Tailwind et Supabase :
> un changement demanderait de migrer les données, les comptes et les fichiers.
>
> Le reste de ce document peut encore parler de « la fondation » : lisez « l'entreprise ».


Site francophone de la Fondation Horizon Solidaire (Sénégal) : présentation de la fondation, programmes,
activités et campagnes, transparence, actualités, galerie, bénévolat, partenariats, et un **espace
d'administration** pour publier les activités, événements, projets et campagnes sans toucher au code.

> **Dons par virement bancaire.** Le site ne propose aucun paiement en ligne : la page « Nous soutenir » affiche
> le compte bancaire de la fondation, à renseigner dans `src/config/donations.ts` (voir « Dons par virement »).

> **Important.** Le site n'invente aucune donnée réelle. Tout ce qui manque s'affiche « À compléter par
> la fondation » ou reste masqué. La liste complète des informations à fournir se trouve dans
> [`INFORMATIONS-A-FOURNIR.md`](./INFORMATIONS-A-FOURNIR.md).

## Stack technique

- **Next.js 16** (App Router, React 19, TypeScript) : pages rapides et bien référencées, et partie serveur
  intégrée (administration, formulaires).
- **CSS simple** avec variables de thème (`src/app/globals.css`), sans framework lourd.
- **Dépendances limitées** : `next`, `react`, `react-dom`, `server-only`, plus `postgres` (base de données),
  `@vercel/blob` (stockage des images) et `sharp` (optimisation des images).
- **Hébergement visé : Vercel**, avec deux services gratuits à ajouter depuis l'onglet *Storage* de Vercel :
  une base **PostgreSQL (Neon)** et un magasin **Vercel Blob**. Voir « Espace d'administration ».
- Polices auto-hébergées au build (aucune requête vers Google côté visiteur), aucun traceur, aucun cookie
  non essentiel : pas de bandeau de consentement nécessaire.

## Installation et lancement

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install
cp .env.example .env.local      # puis adaptez les valeurs
npm run dev                     # http://localhost:3000
```

Production :

```bash
npm run build
npm start                       # port 3000 par défaut (PORT=8080 npm start pour changer)
```

Autres commandes : `npm run typecheck` (TypeScript) et `npm test` (validation des fiches, mots de passe, sessions,
droits des rôles et formulaires).

En local, sans aucune variable, le site fonctionne et l'administration enregistre ses données dans `data/`
(voir « Ce qui fonctionne en local »).

## Structure

```
src/
  app/
    (site)/               Pages publiques (accueil, programmes, activites, actualites, faire-un-don…)
    admin/                Espace d'administration (connexion, fiches, comptes, historique, messages)
    api/admin/            Routes protégées : session, installation, fiches, médias, comptes
    api/contact/          Formulaires contact / bénévolat / partenariat
    media/[id]/[variante] Diffusion contrôlée des images et PDF importés
  components/             Composants partagés ; admin/ pour l'administration
  config/
    site.ts               Identité, logo, coordonnées, statut juridique, chiffres d'impact
    donations.ts          Coordonnées bancaires affichées sur la page « Nous soutenir »
  content/                Contenus fixes : programmes, actualités, galerie, rapports, équipe, FAQ
  lib/
    auth/                 Mots de passe, sessions, rôles, comptes
    db/                   Base de données (PostgreSQL ou fichiers locaux) et stockage des fichiers
    fiches/               Modèle, validation, enregistrement et images des fiches
public/images/            Logo et images d'illustration
data/                     Données locales de développement (non versionné)
tests/                    Tests automatisés
```

## Modifier les contenus

Tous les contenus sont dans `src/config/` et `src/content/`, sous forme de fichiers TypeScript commentés.
Après modification : `npm run build` puis redémarrage (ou redéploiement).

- **Logo** : déposez le fichier dans `public/images/`, puis renseignez `logo.src`, `logo.width` et `logo.height`
  (dimensions réelles du fichier) dans `src/config/site.ts`. Les proportions sont préservées automatiquement.
- **Chiffres d'impact** : `site.impact`. Une valeur `null` affiche « Données à renseigner ».
- **Activités, événements, projets et campagnes** : ils ne sont plus dans le code. Ils se gèrent dans l'espace
  d'administration (`/admin`), voir plus bas.
- **Exemples de démonstration** (actualités) : marqués « Exemple fictif ». Ils ne sont pas indexés et sont
  retirés en passant `site.showExamples` à `false`.
- **Documents de transparence** : PDF dans `public/documents/` + entrée dans `src/content/rapports.ts`
  (avec date de publication et de mise à jour).
- **Vidéos** : utilisez une URL d'intégration `https://www.youtube-nocookie.com/embed/...` (déjà autorisée
  par la politique de sécurité du site, `next.config.ts`).

### Langues : français, anglais, espagnol et italien

Le site public existe en **français** (par défaut), en **anglais**, en **espagnol** et en **italien**. Le visiteur
change de langue avec le menu FR / EN / ES / IT de l'en-tête ; son choix est gardé dans un petit cookie technique
(`fhs_lang`), et les adresses des pages ne changent pas. L'espace d'administration reste en français.

- Textes des pages : écrits directement dans chaque page sous la forme
  `t("texte français", "English text", "texto en español", "testo in italiano")` (fonction fournie par
  `src/i18n/server.ts`). Les quatre langues sont obligatoires : `npm run typecheck` signale tout texte oublié.
- Programmes, FAQ, catégories, textes alternatifs des images : traductions dans `src/content/`
  (`programmesEn` / `programmesEs` / `programmesIt`, `faqEn` / `faqEs` / `faqIt`, champ `translations` des
  actualités, `altEn` / `altEs` / `altIt` des images). Devise et présentation : `site.en`, `site.es`, `site.it`
  dans `src/config/site.ts`.
- Fiches d'activités saisies dans `/admin` : publiées telles qu'elles ont été écrites (en français) ;
  dans les autres langues, la page précise qu'elle a été rédigée en français.
- Pour ajouter une langue : l'ajouter au type `Locale` et à `locales` dans `src/i18n/index.ts`, puis suivre les
  erreurs de `npm run typecheck`.
- Les traductions ont été rédigées avec soin mais doivent être **relues** par une personne compétente avant une
  communication officielle.

## Espace d'administration

Adresse : **`https://votre-site/admin`** (en local : `http://localhost:3000/admin`). Il n'y a aucun lien vers cet
espace dans le site public ; il n'est pas indexé par les moteurs de recherche.

### Ce qu'il faut configurer chez l'hébergeur (une seule fois)

L'administration a besoin de trois choses. Tant qu'elles manquent, `/admin` affiche une page « Configuration »
qui indique ce qui manque (sans jamais afficher de valeur secrète), et le site public reste consultable.

| Variable | Rôle | Comment l'obtenir |
|---|---|---|
| `DATABASE_URL` | Base de données (fiches, comptes, historique, messages) | Vercel > projet > **Storage** > *Create Database* > **Neon (PostgreSQL)**, puis *Connect Project* : la variable est ajoutée automatiquement (elle peut s'appeler `POSTGRES_URL`, le site accepte les deux). Tout autre PostgreSQL hébergé convient (Supabase…). |
| `BLOB_READ_WRITE_TOKEN` ou `BLOB_STORE_ID` | Stockage des images et PDF importés | Vercel > **Storage** > *Create* > **Blob**, accès **Private**, puis *Connect Project* : la variable est ajoutée automatiquement (cocher « Add a read-write token » est possible mais pas obligatoire). |
| `AUTH_SECRET` | Signature des sessions de connexion | Une longue chaîne aléatoire (32 caractères minimum). Sur un ordinateur : `openssl rand -base64 48`. |
| `ADMIN_SETUP_TOKEN` | Code à usage unique pour créer le premier administrateur | Une chaîne aléatoire d'au moins 16 caractères que vous choisissez. Peut être supprimée une fois le premier compte créé. |

Ajoutez `AUTH_SECRET` et `ADMIN_SETUP_TOKEN` dans Vercel > projet > **Settings > Environment Variables**, puis
**redéployez** (onglet *Deployments* > *Redeploy*). Aucun mot de passe par défaut n'existe dans le code.

Le magasin Blob doit être créé en accès **Private** : les fichiers ne sont alors lisibles qu'à travers le site,
qui vérifie que la fiche est publiée. (`BLOB_ACCESS=public` n'est à utiliser que si votre magasin est public.)

### Créer le premier compte administrateur

1. Ouvrez `https://votre-site/admin` : vous arrivez sur « Créer le premier administrateur ».
2. Saisissez le code `ADMIN_SETUP_TOKEN`, votre nom, votre e-mail et un mot de passe de 12 caractères minimum
   (une phrase de plusieurs mots est idéale).
3. Le compte est créé et vous êtes connecté. **La page d'installation se ferme définitivement** dès qu'un compte
   existe. Vous pouvez ensuite retirer `ADMIN_SETUP_TOKEN` des variables Vercel.

Les autres comptes se créent dans **Comptes** : l'administrateur choisit un mot de passe provisoire, le transmet
par un moyen sûr, et la personne le change dans **Mon compte**. Mot de passe oublié : un administrateur en
définit un nouveau (bouton « Nouveau mot de passe »).

### Rôles

| Action | Éditeur | Administrateur |
|---|---|---|
| Créer une fiche, modifier une fiche non publiée, importer images et PDF | oui | oui |
| Modifier une fiche déjà publiée | non | oui |
| Publier, retirer du site, archiver, sortir des archives | non | oui |
| Supprimer définitivement (seulement une fiche jamais publiée) | non | oui |
| Valider les montants (budget, collecté, dépensé) pour les afficher | non | oui |
| Gérer les comptes, consulter l'historique et les messages reçus | non | oui |

Il reste toujours au moins un administrateur actif (le site refuse de désactiver ou rétrograder le dernier).
Désactiver un compte, changer son rôle ou son mot de passe le déconnecte immédiatement de tous ses appareils.

### Créer, modifier, publier et archiver une fiche

1. **Fiches > Nouvelle fiche.** Remplissez : type (activité, événement, projet, campagne), domaine d'action
   (les programmes du site), titre, résumé, description, zone (région, département, commune, localité), dates
   (une date avec heure et durée, ou une période), calendrier détaillé (étapes), budget, images, documents PDF,
   bouton d'appel à l'action (participer, devenir bénévole, en savoir plus, soutenir la campagne) et statut
   (brouillon, planifié, en cours, terminé).
2. **Enregistrer** ne publie jamais. La fiche reste invisible du public, ses images aussi. Le bouton **Aperçu**
   montre la page telle qu'elle apparaîtra.
3. **Publier** (administrateur) : possible si le statut n'est pas « brouillon » et si la description, la zone
   et la date sont renseignées. La fiche apparaît alors dans « Activités », sur l'accueil, dans la page du
   programme et dans le sitemap.
4. **Modifier** une fiche publiée (administrateur) : les changements sont en ligne dès l'enregistrement.
   L'adresse de la page ne change plus après la première publication.
5. **Retirer du site** : la fiche redevient invisible, sans être archivée.
6. **Archiver** : la fiche disparaît du site, des filtres, des compteurs et du sitemap, et n'est plus
   modifiable ; ses images ne sont plus servies. **Sortir des archives** la remet en brouillon non publié.
7. **Supprimer** n'est possible que pour une fiche jamais publiée, après avoir tapé SUPPRIMER. Une fiche déjà
   publiée s'archive.

Ce que voit le public : uniquement les fiches publiées et non archivées. Un événement dont la date est passée
est affiché « Date passée » ou « Terminé », jamais « À venir ». Les montants n'apparaissent que s'ils ont été
cochés « validés » par un administrateur ; si un éditeur les modifie ensuite, la validation est annulée.

### Images et documents

- **Import** depuis un ordinateur ou un téléphone (appareil photo ou galerie), avec aperçu immédiat, et boutons
  « Remplacer » et « Retirer ».
- **Formats acceptés** : JPEG, PNG, WebP (20 Mo maximum avant traitement, 400 px de large minimum). Les photos
  d'iPhone (HEIC) sont converties en JPEG par le téléphone lors de l'envoi.
- **Dans le navigateur**, l'image est redressée, réduite à 2400 px maximum et réencodée (moins de 4 Mo), ce qui
  supprime aussi les métadonnées, dont la position GPS.
- **Sur le serveur**, le vrai format est revérifié (un faux fichier est refusé), l'envoi est limité à **4 Mo**,
  puis deux versions WebP sont produites : **1600 px** (écrans haute résolution) et **800 px** (téléphones,
  vignettes). Le navigateur du visiteur choisit la bonne taille.
- **Texte alternatif obligatoire**, légende facultative, et une case **autorisations** obligatoire : « aucune
  personne reconnaissable » ou « accord écrit des personnes, et des parents ou tuteurs pour les mineurs ».
  Sans accord écrit, ne publiez pas de photo où l'on reconnaît un enfant ou un bénéficiaire.
- **Documents** : PDF uniquement, 4 Mo maximum chacun.
- **Où sont stockés les fichiers** : dans le magasin **Vercel Blob** privé (dossier `fhs/img/` et `fhs/doc/`), ou
  dans `data/uploads/` en local. Ils sont diffusés par `/media/<identifiant>/<lg|md|pdf>`, qui ne répond aux
  visiteurs que si la fiche est publiée. Remplacer ou retirer une image d'une fiche supprime l'ancien fichier
  à l'enregistrement ; les imports abandonnés sont nettoyés après 24 heures.

### Historique

Chaque création, modification, publication, retrait, archivage, suppression, validation de montants et
changement de compte est enregistré avec l'auteur, la date et l'action (menu **Historique**, administrateurs).
Aucune donnée sensible n'y figure (ni mot de passe, ni adresse IP).

### Sauvegarde

- **Base de données** : Neon conserve un historique permettant de restaurer la base à un instant passé
  (*Restore*, durée selon votre offre). Faites aussi, chaque mois, un export complet depuis un ordinateur :
  `pg_dump "$DATABASE_URL" > sauvegarde-AAAA-MM-JJ.sql` (toutes les données sont dans la table `fhs_documents`).
  Restauration : `psql "$DATABASE_URL" < sauvegarde-AAAA-MM-JJ.sql`.
- **Images et documents** : téléchargez le contenu du magasin Blob (Vercel > Storage > Blob > *Browse*, ou
  l'outil en ligne de commande `vercel blob`). Gardez les sauvegardes dans un endroit protégé : elles
  contiennent des données personnelles (comptes, messages).
- **En local** : sauvegardez le dossier `data/`.

### Ce qui fonctionne en local et ce qui demande une configuration

| Situation | Fonctionnement |
|---|---|
| Sur votre ordinateur, sans variable | Tout fonctionne : données dans `data/db/`, images dans `data/uploads/`. Il faut seulement `AUTH_SECRET` et `ADMIN_SETUP_TOKEN` dans `.env.local` pour se connecter. |
| Serveur avec disque persistant (VPS) | Comme en local ; sauvegardez `data/`. Une base PostgreSQL reste recommandée. |
| Vercel sans base ni Blob | Le site public fonctionne (aucune activité affichée), l'administration affiche « Configuration ». Les messages de contact ne sont enregistrés que si `FORMS_WEBHOOK_URL` est défini. |
| Vercel avec Neon, Blob, `AUTH_SECRET` | Tout fonctionne et les données sont conservées. |

Ce qui a été vérifié avant livraison : le parcours complet (installation, comptes, fiche avec image et PDF,
publication, validation du budget, événement passé, droits de l'éditeur, archivage, suppression, refus des faux
fichiers et des requêtes non autorisées) avec une vraie base PostgreSQL 16 et avec le stockage local.
**Vercel Blob n'a pas pu être testé** sans magasin réel : faites un essai d'import d'image après sa création.

### Limites connues

- Le limiteur de tentatives de connexion est en mémoire : sur Vercel, chaque instance a son propre compteur.
  Activez en plus la protection de Vercel (*Firewall*) si des attaques sont constatées.
- Pas d'envoi d'e-mail (mot de passe oublié, notification de nouveau message) : ce serait à ajouter avec un
  service d'e-mail transactionnel.
- Les actualités, la galerie et les rapports restent dans le code (`src/content/`).

## Nom de domaine : fondationhorizonsolidaire.com

Le site est prévu pour être servi à l'adresse **https://fondationhorizonsolidaire.com** (déclarée dans
`site.domain`, `src/config/site.ts`). L'hébergement reste Vercel ; le domaine pointe simplement vers lui.

1. **Vercel** > projet > *Settings* > *Domains* > *Add Domain* : saisir `fondationhorizonsolidaire.com`,
   accepter la proposition d'ajouter aussi `www.fondationhorizonsolidaire.com` redirigé vers l'adresse principale.
2. **Chez le fournisseur du nom de domaine** (zone DNS) : créer exactement les enregistrements que Vercel affiche
   à l'étape 1. En général :
   - type **A**, nom `@` (domaine nu), valeur indiquée par Vercel (souvent `76.76.21.21`) ;
   - type **CNAME**, nom `www`, valeur indiquée par Vercel (souvent `cname.vercel-dns.com`).
   Supprimer les anciens enregistrements A / AAAA / CNAME qui pointent ailleurs pour `@` et `www` (page de
   parking du fournisseur). Ne pas toucher aux enregistrements **MX** si une messagerie utilise ce domaine.
   Variante : remplacer les serveurs DNS du domaine par ceux de Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`).
3. Attendre que Vercel affiche **Valid Configuration** (quelques minutes à 48 h). Le certificat HTTPS est créé
   automatiquement.
4. Ajouter la variable `NEXT_PUBLIC_SITE_URL=https://fondationhorizonsolidaire.com` (Production), puis
   **Redeploy** sans cache. Sans elle, le site utilise déjà le domaine de production choisi dans Vercel.
5. Facultatif : dans *Domains*, rediriger `fondation-horizon-solidaire.vercel.app` vers le nouveau domaine.

Le domaine sert alors : liens canoniques et de partage, `sitemap.xml`, `robots.txt`, contrôle d'origine des
et contrôle d'origine des formulaires.

## Dons par virement

Le site **n'encaisse rien** et ne propose **aucun paiement en ligne**. La page `/faire-un-don` (« Nous soutenir »)
affiche le compte bancaire de la fondation, avec des boutons pour copier le RIB ou l'IBAN, un **motif de virement**
à indiquer (par exemple `DON EDUCATION - VOTRE NOM`) et un bouton « J'ai fait un virement » qui ouvre le
formulaire de contact. Depuis une fiche « Soutenir la campagne » ou un programme, le motif est pré-rempli.

**Liens directs à partager** (même adresse dans les 4 langues, défilement doux sous l'en-tête) :

- `/faire-un-don#depuis-letranger` : bloc « Donner depuis l'étranger » ;
- `/faire-un-don#depuis-le-senegal` : bloc « Donner depuis le Sénégal » ;
- pour imposer une langue : `/langue/en?retour=/faire-un-don%23depuis-letranger` (`fr`, `en`, `es` ou `it`).

Les anciennes ancres `#virement-international` et `#virement` restent valables.

**Renseigner les coordonnées** : ouvrir `src/config/donations.ts` et remplir, en recopiant exactement le RIB
remis par la banque :

| Champ | Contenu |
|---|---|
| `holder` | titulaire du compte, tel qu'il apparaît sur le RIB |
| `bank` | nom de la banque |
| `branch` | agence (facultatif) |
| `rib` | RIB complet (code banque, guichet, numéro de compte, clé) |
| `iban` | IBAN, pour les virements depuis l'étranger (facultatif) |
| `bic` | code BIC / SWIFT (facultatif, utile depuis l'étranger) |

**Virement international (SWIFT).** Quand l'IBAN et le BIC sont renseignés, la page « Faire un don » affiche un
bloc « Virement international (SWIFT) » (bénéficiaire, banque, IBAN, BIC, devise, délai, frais, référence à
indiquer), dans les quatre langues du site. Les frais de réception prélevés par Coris Bank se renseignent dans
`internationalTransfer.receivingFees` (même fichier) ; tant qu'ils valent `null`, aucun montant n'est affiché.

`foundersAccount: true` indique que le compte n'est pas encore au nom de la fondation (fondation en cours de
création, compte de l'entreprise du fondateur) : la page « Nous soutenir » et les conditions de don le disent
clairement. Le passer à `false` en changeant les coordonnées dès l'ouverture d'un compte au nom de la fondation.

Tant que `holder`, `bank` et le RIB ou l'IBAN ne sont pas remplis, la page affiche « Les coordonnées bancaires
arrivent bientôt » et invite à contacter la fondation. `/admin/configuration` indique si elles sont renseignées.
Ces coordonnées sont publiques par nature (elles servent à recevoir de l'argent) ; ne jamais y mettre de code
d'accès à la banque en ligne ni de numéro de carte.

Un don n'est considéré comme reçu qu'une fois le virement constaté sur le relevé du compte.

### Registre des dons reçus (`/admin/dons`)

Chaque virement arrivé sur le compte s'enregistre comme un don, pour pouvoir justifier plus tard l'origine des
fonds (retraits, contrôles, rapports) :

1. **Enregistrer** (« Enregistrer un virement reçu », administrateurs et éditeurs) : date de crédit, montant,
   devise (et montant crédité en FCFA pour une devise étrangère), donateur ou « anonyme », libellé du virement
   recopié du relevé, affectation (programme, campagne ou besoins prioritaires), note, **justificatif** (avis de
   crédit ou extrait de relevé en PDF, JPEG ou PNG, jamais publié). Un numéro est attribué : `FHS-2026-0001`.
2. **Vérifier** (administrateurs) : après avoir vu le virement sur le relevé, bouton « Vérifié sur le relevé ».
   Un don vérifié n'est plus modifiable.
3. **Corriger** : avant vérification, la saisie peut être corrigée ; chaque correction est tracée. Après, seule
   une **annulation motivée** est possible ; le don reste visible, barré, et n'entre plus dans les totaux.
4. **Reçu de don** : page imprimable (ou « Enregistrer au format PDF ») pour un don vérifié. Il atteste la
   réception et précise qu'il ne vaut pas reçu fiscal ; les mentions légales (`site.legal`) s'y ajoutent dès
   qu'elles sont renseignées.
5. **Totaux et export** : totaux par mois et par affectation, filtre par période, export CSV (Excel) du
   registre complet, dons annulés compris avec leur motif.

Rien n'est supprimable ; chaque étape figure dans l'historique du don et dans `/admin/historique`. Aucune
donnée du registre n'est affichée sur le site public. L'ancienne
intégration PayTech a été retirée ; si vous l'aviez configurée, supprimez les variables `PAYTECH_API_KEY`,
`PAYTECH_API_SECRET` et `PAYTECH_ENV` dans Vercel (Settings > Environment Variables). Le code reste
consultable dans l'historique git (commit `fd5ca73`) si la fondation souhaite y revenir.

## Logo et images

- **Logo officiel** : fourni par la fondation, recadré (sans bandes noires, sans retouche ni déformation) dans
  `public/images/logo/` : `logo-1782-agro-business.png` (visuel officiel : bannière d'accueil, À propos,
  image de partage), `embleme-1782.png` (en-tête, pied de page) et `embleme-horizon-solidaire.png` (page Horizon Solidaire),
  recadrés depuis le logo officiel sans retouche. L'icône d'onglet est `src/app/icon.png` / `apple-icon.png`.
- **Images d'illustration** : photos libres de droits sous [licence Unsplash](https://unsplash.com/license) ou
  [licence Pexels](https://www.pexels.com/license/) (usage gratuit, sans autorisation préalable), **hébergées sur le
  site** dans `public/images/illustrations/` (aucune requête vers un service tiers). Elles sont déclarées dans
  `src/content/images.ts`, affichées avec la mention « Image d'illustration » et un crédit, et **ne représentent pas
  des actions de la fondation**. Chaque photo a été regardée avant d'être retenue : contexte africain, sénégalais
  dès que possible. Remplacez-les par vos propres photos (avec consentement) dès que possible.

| Fichier | Usage | Photographe | Lieu indiqué | Source |
|---|---|---|---|---|
| marche-senegal.jpg | Accueil, Autonomisation | Wietse Jongsma | Sénégal | https://unsplash.com/photos/people-are-selling-goods-at-a-bustling-marketplace-DTUFoTIhzgU |
| village-senegal.jpg | Aide humanitaire | Wietse Jongsma | Sénégal | https://unsplash.com/photos/people-are-working-in-a-small-african-village-DJa0dqgMluM |
| lac-rose-sel.jpg | Exemple projet femmes | Seyni Diouck | Lac Rose, Sénégal | https://unsplash.com/photos/2g8mNsYL5u8 |
| celebration-senegal.jpg | Exemple d'article, galerie | Felipe Esono Nguema | Sénégal | https://www.pexels.com/photo/vibrant-celebration-with-senegal-flags-36598097/ |
| pecheurs-dakar.jpg | Exemple d'article, galerie | Amaury Michaux | Dakar, Sénégal | https://www.pexels.com/photo/fishermen-with-fishing-boat-on-sea-shore-in-senegal-18189731/ |
| plage-goree.jpg | Galerie | Amaury Michaux | Dakar, Sénégal | https://www.pexels.com/photo/sea-shore-in-town-in-senegal-18189694/ |
| rue-rufisque.jpg | Réserve | Papa Birame Faye | Rufisque, Sénégal | https://www.pexels.com/photo/man-on-a-chaise-in-a-narrow-alley-14598168/ |
| reunion-communautaire.jpg | Solidarité, galerie | Random Institute | non précisé | https://unsplash.com/photos/a-diverse-group-of-people-sitting-together-fOeH7Nh2oy0 |
| formation-classe.jpg | Éducation, galerie | Aristide Ouedraogo | non précisé | https://www.pexels.com/photo/african-classroom-training-session-with-uniformed-students-31820972/ |
| agricultrices.jpg | Développement local | Annie Spratt | Sierra Leone | https://unsplash.com/photos/woman-planting-during-daytime-QYcSeY7vuZM |
| etude-cahier.jpg | Exemple projet éducation, galerie | David Geneugelijk | non précisé | https://unsplash.com/photos/a-student-carefully-draws-lines-with-a-ruler-zzcHmwBaG0w |
| soignant-stethoscope.jpg | Santé, exemple projet santé | Hush Naidoo Jade Photography | Durban, Afrique du Sud | https://unsplash.com/photos/5HrQmJkIP_U |

Les photos mettant des enfants au premier plan ont été volontairement écartées.

## Messages des formulaires

Les messages (contact, bénévolat, partenariat) sont enregistrés dans la base de données et consultables par les
administrateurs dans **Administration > Messages**. Ils peuvent aussi être transférés vers un webhook HTTPS
(`FORMS_WEBHOOK_URL`) pour être reçus par e-mail via Make, Zapier, n8n, etc.

## Sécurité, accessibilité et performances

- En-têtes de sécurité (CSP stricte, HSTS en production, anti-iframe, `nosniff`) dans `next.config.ts`.
- Formulaires : validation serveur, vérification d'origine (anti-CSRF), limite de débit, champ piège et délai
  minimal anti-robots, sans captcha contraignant.
- Navigation au clavier, lien d'évitement, focus visible, libellés et messages d'erreur reliés aux champs,
  annonces pour lecteurs d'écran, contrastes AA, réduction des animations respectée (`prefers-reduced-motion`).
- Pages légères, images en WebP aux bonnes dimensions, polices optimisées, aucune bibliothèque
  JavaScript tierce.
- SEO : titres et descriptions par page, Open Graph, image de partage générée, `sitemap.xml` (fiches publiées
  incluses automatiquement), `robots.txt`, données structurées FAQ. L'administration n'est pas indexée.
- Administration : mots de passe hachés (scrypt), cookie de session `HttpOnly`, `SameSite=Lax` et `Secure`,
  expiration après 8 heures, vérification d'origine sur chaque modification, droits vérifiés côté serveur pour
  chaque action, validation serveur de toutes les données, limitation des tentatives de connexion.
