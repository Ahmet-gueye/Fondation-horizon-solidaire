# Informations à fournir (site 1782 Agro Business)

Le site n'invente aucune information sur l'entreprise. Tant qu'un élément manque, il est masqué
(ou, pour quelques coordonnées, signalé « à compléter »). Voici ce qu'il faut transmettre, et où le renseigner.

**Ne jamais publier** : NINEA, RCCM, adresse personnelle de l'exploitant (décision de l'exploitant).

## 1. Identité

| Information | Où la renseigner |
|---|---|
| Logo de 1782 Agro Business (PNG haute définition ou SVG). En attendant, un simple badge « 1782 » s'affiche | `public/images/logo/` puis `site.logo` |
| Validation de la devise proposée « Cultiver, élever, partager » | `site.motto` dans `src/config/site.ts` |
| Nom de domaine : le site garde fondationhorizonsolidaire.com pour l'instant. Un nouveau domaine est à décider | Vercel puis `NEXT_PUBLIC_SITE_URL` |

## 2. Activités (textes volontairement généraux tant que rien n'est fourni)

- Cultures pratiquées et saisons de récolte → `src/content/programmes.ts` (domaine `cultures`)
- Légumes produits en maraîchage → domaine `maraichage`
- Espèces élevées et conditions de vente du bétail → domaine `elevage`
- Contenu des « autres activités » → domaine `autres-activites`
- Zones d'activité (commune ou région, jamais une adresse personnelle) → `site.interventionZones`, `site.legal.headquarters`
- Chiffres vérifiés (hectares, têtes de bétail…) : la section reste masquée tant qu'ils sont vides → `site.impact`

## 3. Photos

Les images actuelles sont des illustrations libres de droits (Unsplash, Pexels), signalées comme telles.
À fournir : photos réelles des champs, du maraîchage, du bétail et des actions solidaires, avec l'accord
des personnes reconnaissables. Elles s'ajoutent aux fiches dans `/admin` ou dans `src/content/galerie.ts`.

## 4. Coordonnées

- ✅ E-mails et téléphone intégrés
- Restent à fournir : WhatsApp éventuel, adresse professionnelle du lieu d'exploitation (facultative), horaires → `site.contact`
- Comptes de réseaux sociaux (URL exactes) → `site.socials`

## 5. Mentions légales

- ✅ Forme juridique (entreprise individuelle) et hébergeur (Vercel) renseignés
- Directeur ou directrice de la publication (nom de l'exploitant, s'il accepte de le publier) → `site.legal.publicationDirector`

## 6. Actions solidaires et dons

- ✅ Compte Coris Bank publié sur la page « Actions solidaires » (`src/config/donations.ts`)
- Premières actions solidaires à publier dans `/admin` (domaine « Actions solidaires » ou type « campagne »)
- Bilans des dons, une fois vérifiés → `src/content/rapports.ts`
- Rappel : pas de reçu fiscal, seulement une attestation de réception (`/admin/dons`)
