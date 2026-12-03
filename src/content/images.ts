import type { Locale } from "@/i18n";

/**
 * Images d'illustration libres de droits, hébergées sur le site (`public/images/illustrations/`).
 * Licences : Unsplash (https://unsplash.com/license) et Pexels (https://www.pexels.com/license/) :
 * usage gratuit, sans autorisation préalable. Chaque photo a été regardée avant d'être retenue
 * (contexte africain, de préférence sénégalais ; pas d'enfant identifiable au premier plan).
 *
 * IMPORTANT : ces photos NE représentent PAS l'exploitation, ses produits, ses actions ni les lieux
 * de 1782 Agro Business. Elles sont toujours signalées « Image d'illustration ».
 * Remplacez-les par vos propres photos (avec consentement) dès que possible.
 */

export type StockImage = {
  src: string;
  alt: string;
  author: string;
  source?: "Unsplash" | "Pexels";
  page?: string; // page de la photo (crédit et licence)
  location?: string;
};

const dir = "/images/illustrations";

export const stock = {
  marche: {
    src: `${dir}/marche-senegal.jpg`,
    alt: "Femmes vendant fruits, légumes et céréales sur un marché au Sénégal",
    author: "Wietse Jongsma",
    source: "Unsplash",
    page: "https://unsplash.com/photos/people-are-selling-goods-at-a-bustling-marketplace-DTUFoTIhzgU",
    location: "Sénégal",
  },
  village: {
    src: `${dir}/village-senegal.jpg`,
    alt: "Habitants d'un village sénégalais portant des bassines entre les cases",
    author: "Wietse Jongsma",
    source: "Unsplash",
    page: "https://unsplash.com/photos/people-are-working-in-a-small-african-village-DJa0dqgMluM",
    location: "Sénégal",
  },
  lacRose: {
    src: `${dir}/lac-rose-sel.jpg`,
    alt: "Travailleurs récoltant le sel au bord du lac Rose",
    author: "Seyni Diouck",
    source: "Unsplash",
    page: "https://unsplash.com/photos/2g8mNsYL5u8",
    location: "Lac Rose, Sénégal",
  },
  reunion: {
    src: `${dir}/reunion-communautaire.jpg`,
    alt: "Hommes et femmes réunis lors d'une rencontre communautaire",
    author: "Random Institute",
    source: "Unsplash",
    page: "https://unsplash.com/photos/a-diverse-group-of-people-sitting-together-fOeH7Nh2oy0",
    location: "Afrique de l'Ouest",
  },
  agricultrices: {
    src: `${dir}/agricultrices.jpg`,
    alt: "Femmes cultivant leur parcelle au milieu des palmiers",
    author: "Annie Spratt",
    source: "Unsplash",
    page: "https://unsplash.com/photos/woman-planting-during-daytime-QYcSeY7vuZM",
    location: "Sierra Leone",
  },
  cahier: {
    src: `${dir}/etude-cahier.jpg`,
    alt: "Une élève trace des lignes à la règle dans son cahier",
    author: "David Geneugelijk",
    source: "Unsplash",
    page: "https://unsplash.com/photos/a-student-carefully-draws-lines-with-a-ruler-zzcHmwBaG0w",
  },
  formation: {
    src: `${dir}/formation-classe.jpg`,
    alt: "Un formateur anime une séance devant une salle d'apprenants",
    author: "Aristide Ouedraogo",
    source: "Pexels",
    page: "https://www.pexels.com/photo/african-classroom-training-session-with-uniformed-students-31820972/",
    location: "Afrique",
  },
  soignant: {
    src: `${dir}/soignant-stethoscope.jpg`,
    alt: "Un soignant souriant tend son stéthoscope",
    author: "Hush Naidoo Jade Photography",
    source: "Unsplash",
    page: "https://unsplash.com/photos/5HrQmJkIP_U",
    location: "Durban, Afrique du Sud",
  },
  celebration: {
    src: `${dir}/celebration-senegal.jpg`,
    alt: "Jeunes adultes célébrant avec des drapeaux du Sénégal",
    author: "Felipe Esono Nguema",
    source: "Pexels",
    page: "https://www.pexels.com/photo/vibrant-celebration-with-senegal-flags-36598097/",
    location: "Sénégal",
  },
  pecheurs: {
    src: `${dir}/pecheurs-dakar.jpg`,
    alt: "Pêcheurs ramenant leur pirogue sur la plage",
    author: "Amaury Michaux",
    source: "Pexels",
    page: "https://www.pexels.com/photo/fishermen-with-fishing-boat-on-sea-shore-in-senegal-18189731/",
    location: "Dakar, Sénégal",
  },
  goree: {
    src: `${dir}/plage-goree.jpg`,
    alt: "Plage animée au pied des maisons colorées",
    author: "Amaury Michaux",
    source: "Pexels",
    page: "https://www.pexels.com/photo/sea-shore-in-town-in-senegal-18189694/",
    location: "Dakar, Sénégal",
  },
  rufisque: {
    src: `${dir}/rue-rufisque.jpg`,
    alt: "Charrette tirée par un cheval dans une rue de Rufisque",
    author: "Papa Birame Faye",
    source: "Pexels",
    page: "https://www.pexels.com/photo/man-on-a-chaise-in-a-narrow-alley-14598168/",
    location: "Rufisque, Sénégal",
  },
} satisfies Record<string, StockImage>;

/**
 * Visuels transmis par 1782 Agro Business (décembre 2026). Ce sont des visuels d'illustration
 * (images générées ou de banque d'images), PAS des photos de l'exploitation : ils restent signalés
 * « Image d'illustration » et ne servent jamais de preuve d'une réalisation. Les bannières d'origine
 * portaient un autre logo et un autre slogan : elles ont été recadrées sur la partie photo seulement.
 */
const act = "/images/activites";
const fourni = "visuel transmis par 1782 Agro Business";
export const visuels = {
  elevageChevresMoutons: { src: `${act}/elevage-chevres-moutons.webp`, alt: "Éleveur avec une chèvre et des moutons, vaches dans l'enclos", author: fourni },
  elevageChevres: { src: `${act}/elevage-chevres.webp`, alt: "Chèvres au cornadis", author: fourni },
  elevageVaches: { src: `${act}/elevage-vaches.webp`, alt: "Vaches mangeant du foin", author: fourni },
  elevagePoule: { src: `${act}/elevage-poule.webp`, alt: "Portrait d'une poule rousse", author: fourni },
  maraichageSalades: { src: `${act}/maraichage-salades.webp`, alt: "Maraîcher récoltant des salades, tomates sur tuteurs à l'arrière", author: fourni },
  maraichagePanier: { src: `${act}/maraichage-panier-legumes.webp`, alt: "Panier de tomates, poivrons, aubergines et carottes au bord des planches de salades", author: fourni },
  fermeVue: { src: `${act}/ferme-vue-ensemble.webp`, alt: "Vue d'ensemble d'une ferme : enclos de moutons, chèvres et poules, serres et parcelles maraîchères", author: fourni },
  culturesChamp: { src: `${act}/cultures-champ.webp`, alt: "Champ cultivé en rangs", author: fourni },
  culturesSerre: { src: `${act}/cultures-serre-tunnel.webp`, alt: "Jeunes plants alignés sous une serre tunnel", author: fourni },
  culturesPlants: { src: `${act}/cultures-plants-tomates.webp`, alt: "Plants de tomates en pots avec goutte-à-goutte", author: fourni },
  culturesHorsSol: { src: `${act}/cultures-hors-sol.webp`, alt: "Jeunes plants en culture hors-sol sous éclairage", author: fourni },
  batimentMacon: { src: `${act}/batiment-macon.webp`, alt: "Maçon en tenue de sécurité posant des parpaings sur un chantier", author: fourni },
  batimentMenuisier: { src: `${act}/batiment-menuisier.webp`, alt: "Menuisier fixant les étagères d'un placard en bois", author: fourni },
  batimentPlombiers: { src: `${act}/batiment-plombiers.webp`, alt: "Trois plombiers raccordant des tuyaux d'eau", author: fourni },
  batimentElectricien: { src: `${act}/batiment-electricien.webp`, alt: "Électricien câblant un tableau électrique", author: fourni },
  batimentCarreleur: { src: `${act}/batiment-carreleur.webp`, alt: "Carreleur posant de grands carreaux sur une terrasse", author: fourni },
} satisfies Record<string, StockImage>;

/** Grande photo de la page d'accueil. */
export const heroImage = stock.marche;

/** Textes alternatifs en anglais (même ordre que `stock`). */
const altEn: Record<string, string> = {
  "Femmes vendant fruits, légumes et céréales sur un marché au Sénégal": "Women selling fruit, vegetables and grain at a market in Senegal",
  "Habitants d'un village sénégalais portant des bassines entre les cases": "Villagers in Senegal carrying basins between the huts",
  "Travailleurs récoltant le sel au bord du lac Rose": "Workers harvesting salt on the shore of Lake Retba (the Pink Lake)",
  "Hommes et femmes réunis lors d'une rencontre communautaire": "Men and women gathered at a community meeting",
  "Femmes cultivant leur parcelle au milieu des palmiers": "Women farming their plot among palm trees",
  "Une élève trace des lignes à la règle dans son cahier": "A pupil drawing lines with a ruler in her exercise book",
  "Un formateur anime une séance devant une salle d'apprenants": "A trainer leading a session in front of a room of learners",
  "Un soignant souriant tend son stéthoscope": "A smiling health worker holding out a stethoscope",
  "Jeunes adultes célébrant avec des drapeaux du Sénégal": "Young adults celebrating with Senegalese flags",
  "Pêcheurs ramenant leur pirogue sur la plage": "Fishermen bringing their pirogue up the beach",
  "Plage animée au pied des maisons colorées": "Busy beach below colourful houses",
  "Charrette tirée par un cheval dans une rue de Rufisque": "Horse-drawn cart in a street in Rufisque",
  "Éleveur avec une chèvre et des moutons, vaches dans l'enclos": "Farmer with a goat and sheep, cows in the pen",
  "Chèvres au cornadis": "Goats at the feeding rail",
  "Vaches mangeant du foin": "Cows eating hay",
  "Portrait d'une poule rousse": "Portrait of a red hen",
  "Maraîcher récoltant des salades, tomates sur tuteurs à l'arrière": "Market gardener picking lettuces, staked tomatoes behind",
  "Panier de tomates, poivrons, aubergines et carottes au bord des planches de salades": "Basket of tomatoes, peppers, aubergines and carrots by the lettuce beds",
  "Vue d'ensemble d'une ferme : enclos de moutons, chèvres et poules, serres et parcelles maraîchères": "Overview of a farm: pens for sheep, goats and hens, greenhouses and vegetable plots",
  "Champ cultivé en rangs": "Field planted in rows",
  "Jeunes plants alignés sous une serre tunnel": "Young plants in rows under a polytunnel",
  "Plants de tomates en pots avec goutte-à-goutte": "Potted tomato plants with drip irrigation",
  "Jeunes plants en culture hors-sol sous éclairage": "Young plants grown hydroponically under lights",
  "Maçon en tenue de sécurité posant des parpaings sur un chantier": "Mason in safety gear laying concrete blocks on a building site",
  "Menuisier fixant les étagères d'un placard en bois": "Carpenter fitting the shelves of a wooden wardrobe",
  "Trois plombiers raccordant des tuyaux d'eau": "Three plumbers connecting water pipes",
  "Électricien câblant un tableau électrique": "Electrician wiring a distribution board",
  "Carreleur posant de grands carreaux sur une terrasse": "Tiler laying large tiles on a terrace",
};

/** Textes alternatifs en espagnol. */
const altEs: Record<string, string> = {
  "Femmes vendant fruits, légumes et céréales sur un marché au Sénégal": "Mujeres vendiendo fruta, verdura y cereales en un mercado de Senegal",
  "Habitants d'un village sénégalais portant des bassines entre les cases": "Habitantes de un pueblo senegalés llevando barreños entre las chozas",
  "Travailleurs récoltant le sel au bord du lac Rose": "Trabajadores recogiendo sal a orillas del lago Rosa",
  "Hommes et femmes réunis lors d'une rencontre communautaire": "Hombres y mujeres reunidos en un encuentro comunitario",
  "Femmes cultivant leur parcelle au milieu des palmiers": "Mujeres cultivando su parcela entre palmeras",
  "Une élève trace des lignes à la règle dans son cahier": "Una alumna traza líneas con una regla en su cuaderno",
  "Un formateur anime une séance devant une salle d'apprenants": "Un formador dirige una sesión ante una sala de alumnos",
  "Un soignant souriant tend son stéthoscope": "Un sanitario sonriente muestra su estetoscopio",
  "Jeunes adultes célébrant avec des drapeaux du Sénégal": "Jóvenes celebrando con banderas de Senegal",
  "Pêcheurs ramenant leur pirogue sur la plage": "Pescadores subiendo su piragua a la playa",
  "Plage animée au pied des maisons colorées": "Playa animada al pie de casas de colores",
  "Charrette tirée par un cheval dans une rue de Rufisque": "Carro tirado por un caballo en una calle de Rufisque",
  "Éleveur avec une chèvre et des moutons, vaches dans l'enclos": "Ganadero con una cabra y ovejas, vacas en el corral",
  "Chèvres au cornadis": "Cabras en el comedero",
  "Vaches mangeant du foin": "Vacas comiendo heno",
  "Portrait d'une poule rousse": "Retrato de una gallina rojiza",
  "Maraîcher récoltant des salades, tomates sur tuteurs à l'arrière": "Horticultor recogiendo lechugas, con tomateras entutoradas al fondo",
  "Panier de tomates, poivrons, aubergines et carottes au bord des planches de salades": "Cesta de tomates, pimientos, berenjenas y zanahorias junto a los bancales de lechugas",
  "Vue d'ensemble d'une ferme : enclos de moutons, chèvres et poules, serres et parcelles maraîchères": "Vista general de una granja: corrales de ovejas, cabras y gallinas, invernaderos y parcelas de hortalizas",
  "Champ cultivé en rangs": "Campo cultivado en hileras",
  "Jeunes plants alignés sous une serre tunnel": "Plantones alineados bajo un invernadero de túnel",
  "Plants de tomates en pots avec goutte-à-goutte": "Tomateras en macetas con riego por goteo",
  "Jeunes plants en culture hors-sol sous éclairage": "Plantones en cultivo sin suelo bajo iluminación",
  "Maçon en tenue de sécurité posant des parpaings sur un chantier": "Albañil con equipo de seguridad colocando bloques de hormigón en una obra",
  "Menuisier fixant les étagères d'un placard en bois": "Carpintero montando los estantes de un armario de madera",
  "Trois plombiers raccordant des tuyaux d'eau": "Tres fontaneros conectando tuberías de agua",
  "Électricien câblant un tableau électrique": "Electricista cableando un cuadro eléctrico",
  "Carreleur posant de grands carreaux sur une terrasse": "Solador colocando baldosas grandes en una terraza",
};

/** Textes alternatifs en italien. */
const altIt: Record<string, string> = {
  "Femmes vendant fruits, légumes et céréales sur un marché au Sénégal": "Donne che vendono frutta, verdura e cereali in un mercato in Senegal",
  "Habitants d'un village sénégalais portant des bassines entre les cases": "Abitanti di un villaggio senegalese che portano delle bacinelle tra le capanne",
  "Travailleurs récoltant le sel au bord du lac Rose": "Lavoratori che raccolgono il sale sulle rive del Lago Rosa",
  "Hommes et femmes réunis lors d'une rencontre communautaire": "Uomini e donne riuniti durante un incontro comunitario",
  "Femmes cultivant leur parcelle au milieu des palmiers": "Donne che coltivano il loro appezzamento tra le palme",
  "Une élève trace des lignes à la règle dans son cahier": "Un'alunna traccia delle linee con il righello sul quaderno",
  "Un formateur anime une séance devant une salle d'apprenants": "Un formatore tiene una lezione davanti a un'aula di allievi",
  "Un soignant souriant tend son stéthoscope": "Un operatore sanitario sorridente porge il suo stetoscopio",
  "Jeunes adultes célébrant avec des drapeaux du Sénégal": "Giovani che festeggiano con le bandiere del Senegal",
  "Pêcheurs ramenant leur pirogue sur la plage": "Pescatori che riportano la piroga sulla spiaggia",
  "Plage animée au pied des maisons colorées": "Spiaggia animata ai piedi di case colorate",
  "Charrette tirée par un cheval dans une rue de Rufisque": "Carretto trainato da un cavallo in una strada di Rufisque",
  "Éleveur avec une chèvre et des moutons, vaches dans l'enclos": "Allevatore con una capra e delle pecore, mucche nel recinto",
  "Chèvres au cornadis": "Capre alla rastrelliera",
  "Vaches mangeant du foin": "Mucche che mangiano fieno",
  "Portrait d'une poule rousse": "Ritratto di una gallina rossa",
  "Maraîcher récoltant des salades, tomates sur tuteurs à l'arrière": "Orticoltore che raccoglie insalata, con pomodori sui tutori sullo sfondo",
  "Panier de tomates, poivrons, aubergines et carottes au bord des planches de salades": "Cesto di pomodori, peperoni, melanzane e carote accanto alle aiuole di insalata",
  "Vue d'ensemble d'une ferme : enclos de moutons, chèvres et poules, serres et parcelles maraîchères": "Veduta d'insieme di una fattoria: recinti di pecore, capre e galline, serre e orti",
  "Champ cultivé en rangs": "Campo coltivato a filari",
  "Jeunes plants alignés sous une serre tunnel": "Giovani piantine allineate sotto una serra a tunnel",
  "Plants de tomates en pots avec goutte-à-goutte": "Piante di pomodoro in vaso con irrigazione a goccia",
  "Jeunes plants en culture hors-sol sous éclairage": "Giovani piantine in coltura fuori suolo sotto illuminazione",
  "Maçon en tenue de sécurité posant des parpaings sur un chantier": "Muratore con dispositivi di sicurezza che posa blocchi di cemento in un cantiere",
  "Menuisier fixant les étagères d'un placard en bois": "Falegname che monta i ripiani di un armadio in legno",
  "Trois plombiers raccordant des tuyaux d'eau": "Tre idraulici che collegano dei tubi dell'acqua",
  "Électricien câblant un tableau électrique": "Elettricista che cabla un quadro elettrico",
  "Carreleur posant de grands carreaux sur une terrasse": "Piastrellista che posa grandi piastrelle su una terrazza",
};

const altByLocale: Record<Exclude<Locale, "fr">, Record<string, string>> = { en: altEn, es: altEs, it: altIt };

/** Traduit le texte alternatif d'une image d'illustration. */
export function localizeImage<I extends { alt: string }>(img: I, locale: Locale): I {
  const alt = locale === "fr" ? undefined : altByLocale[locale][img.alt];
  return alt ? { ...img, alt } : img;
}
