# Informations à fournir (site 1782 Agro Business)

Le site n'invente aucune information sur l'entreprise. Tant qu'un élément manque, il est masqué
(ou, pour quelques coordonnées, signalé « à compléter »). Voici ce qu'il faut transmettre, et où le renseigner.

**Ne jamais publier** : NINEA, RCCM, adresse personnelle de l'exploitant (décision de l'exploitant).

## 1. Identité

| Information | Où la renseigner |
|---|---|
| ✅ Logo officiel intégré. Une version haute définition sur fond transparent (PNG ou SVG) améliorerait l'en-tête | `public/images/logo/` puis `site.logo` |
| ✅ Devise « Entreprendre, investir et agir pour le développement » | `site.motto` |
| Histoire de l'entreprise (date de création, étapes) : la section « Notre histoire » reste masquée tant qu'elle est vide | `src/content/` (historique) |
| Nom de domaine : le site garde fondationhorizonsolidaire.com pour l'instant. Un nouveau domaine est à décider | Vercel puis `NEXT_PUBLIC_SITE_URL` |

## 2. Activités (textes volontairement généraux tant que rien n'est fourni)

- Cultures pratiquées et saisons de récolte → `src/content/programmes.ts` (domaine `cultures`)
- Légumes produits en maraîchage → domaine `maraichage`
- Espèces élevées et conditions de vente du bétail → domaine `elevage`
- Contenu des « autres activités » → domaine `autres-activites`
- Bâtiment (domaine `batiment`) : corps de métier réellement proposés, zones d'intervention, références et photos de chantiers réels (avec accord des clients). En attendant, des visuels d'illustration transmis par l'entreprise s'affichent (maçon, menuisier, plombiers, électricien, carreleur)
- Exportation de produits halieutiques (domaine `produits-halieutiques`) : produits proposés, conditionnements, pays de destination, conditions de vente, agréments ou certifications réellement obtenus, photos réelles. En attendant, une photo d'illustration de pêcheurs s'affiche
- Zones d'activité (commune ou région, jamais une adresse personnelle) → `site.interventionZones`, `site.legal.headquarters`
- Chiffres vérifiés (hectares, têtes de bétail…) : la section reste masquée tant qu'ils sont vides → `site.impact`

## 3. Photos

Les visuels transmis en décembre 2026 (élevage, maraîchage, cultures et serres, vue de ferme) sont placés comme **illustrations** des activités (`public/images/activites/`, `visuels` dans `src/content/images.ts`), signalés « Image d'illustration ». Ils ne sont jamais utilisés dans « Réalisations ». Les deux bannières portaient un autre logo et le slogan « Cultivons aujourd'hui, nourrissons demain » : seule la partie photo a été gardée.

Les images actuelles sont des illustrations libres de droits (Unsplash, Pexels), signalées comme telles.
À fournir : photos réelles des champs, du maraîchage, du bétail et des actions solidaires, avec l'accord
des personnes reconnaissables. Elles s'ajoutent aux fiches dans `/admin` ou dans `src/content/galerie.ts`.

## 4. Coordonnées

- ✅ E-mails et téléphone intégrés
- Restent à fournir : WhatsApp éventuel, adresse professionnelle du lieu d'exploitation (facultative), horaires → `site.contact`
- Liens Facebook, Instagram, TikTok et WhatsApp (URL exactes) : masqués tant qu'ils sont vides → `site.socials`

## 5. Mentions légales

- ✅ Forme juridique (entreprise individuelle) et hébergeur (Vercel) renseignés
- Directeur ou directrice de la publication (nom de l'exploitant, s'il accepte de le publier) → `site.legal.publicationDirector`

## 6. Horizon Solidaire et dons

- ✅ Compte Coris Bank publié sur la page « Faire un don » (`src/config/donations.ts`), avec un bloc « Virement international (SWIFT) »
- Frais de réception que Coris Bank prélève sur un virement venant de l'étranger (à demander à l'agence) → `internationalTransfer.receivingFees` dans `src/config/donations.ts`
- Numéros **Wave** et **Orange Money** de l'entreprise (et nom affiché du compte) → `mobileMoney` dans `src/config/donations.ts`. Un paiement automatique par API demandera les identifiants marchands
- Premières campagnes (objectif de collecte, dates, lieux, photos) à publier dans `/admin` (type « campagne »)
- Bilans des dons, une fois vérifiés → `src/content/rapports.ts`
- Rappel : Horizon Solidaire n'est pas une fondation enregistrée ; pas de reçu fiscal, seulement une attestation de réception (`/admin/dons`)

## 7. Partenaires et témoignages

- Partenaires réels ayant donné leur accord écrit → `/admin/partenaires` (rien n'est affiché sans accord)
- Témoignages réels, avec accord des personnes → `src/content/` (masqués tant qu'il n'y en a pas)
