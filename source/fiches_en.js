const CATEGORIES_EN = {
  personnages: "Characters",
  groupes: "Factions",
  lieux: "Locations",
  notions: "World Lore",
  objets: "Items & Clues",
  jeu: "Player Actions",
  evenements: "Key Moments"
};

const FICHES_EN = [
  {
    "id": "iris",
    "nom": "Iris",
    "cat": "personnages",
    "statut": "decide",
    "alias": [
      "the cartographer"
    ],
    "resume": "Cartographer of Saltport, Iris draws the routes the sea erases.",
    "texte": "### The Unfinished Map\nHer brother Malo drew an island on his last survey. Iris has never seen it, not even from the Low Lighthouse.\n\n### Gear\nShe keeps the Mother-of-Pearl Compass in a pocket stitched into her sleeve.",
    "infos": {
      "Profession": "Cartographer",
      "Home": "Saltport",
      "Brother": "Malo",
      "Guild": "The Watchers"
    },
    "portrait": ""
  },
  {
    "id": "malo",
    "nom": "Malo",
    "cat": "personnages",
    "statut": "decide",
    "alias": [],
    "resume": "Iris’s brother and keeper of the Low Lighthouse.",
    "texte": "He knows the Watchers’ signal. At every white tide, he swaps out a lens in the lighthouse.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "brune",
    "nom": "Brune",
    "cat": "personnages",
    "statut": "decide",
    "alias": [
      "the captain"
    ],
    "resume": "Captain of the Watchers, responsible for sealing the seawalls during the white tide.",
    "texte": "### Harbor Authority\nBrune ensures no resident stays on the causeway past the third bell.\n\n### Suspicions\nShe suspects Malo altered the Low Lighthouse lens without the Watchers’ permission.",
    "infos": {
      "Role": "Captain",
      "Guild": "The Watchers",
      "Post": "Saltport"
    },
    "portrait": ""
  },
  {
    "id": "port",
    "nom": "Saltport",
    "cat": "lieux",
    "statut": "decide",
    "alias": [],
    "resume": "A harbor suspended between two cliffs of salt.",
    "texte": "### The Quays\nThe Watchers live above the map market. A footbridge leads to the Low Lighthouse.",
    "infos": {},
    "portrait": "port.png"
  },
  {
    "id": "phare",
    "nom": "Low Lighthouse",
    "cat": "lieux",
    "statut": "decide",
    "alias": [
      "the lighthouse"
    ],
    "resume": "A lighthouse whose beam illuminates the seabed.",
    "texte": "Malo keeps the key. It can be reached on foot from Saltport.",
    "infos": {
      "Keeper": "Malo",
      "Access": "Saltport"
    },
    "portrait": "phare.png"
  },
  {
    "id": "boussole",
    "nom": "Mother-of-Pearl Compass",
    "cat": "objets",
    "statut": "decide",
    "alias": [
      "the compass"
    ],
    "resume": "A needle that points to the last place its owner told a lie.",
    "texte": "Iris found it beneath the Saltport jetty. Malo refuses to touch it.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "guilde",
    "nom": "The Watchers",
    "cat": "groupes",
    "statut": "decide",
    "alias": [
      "the Watchers",
      "Watchers"
    ],
    "resume": "The guardians of Saltport’s beacons.",
    "texte": "Malo knows every one of their signals.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "maree",
    "nom": "White Tide",
    "cat": "notions",
    "statut": "decide",
    "alias": [
      "white tide"
    ],
    "resume": "When the salt rises, hidden routes appear beneath the waves.",
    "texte": "The white tide only lasts seven minutes. The Watchers time it with the harbor bell.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "sonde",
    "nom": "Sounding",
    "cat": "jeu",
    "statut": "decide",
    "alias": [
      "sound",
      "sounding"
    ],
    "resume": "Chart a safe passage with a sounding pole.",
    "texte": "Iris can sound the shoals starting from the Low Lighthouse.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "appel",
    "nom": "The Third Bell",
    "cat": "evenements",
    "statut": "decide",
    "alias": [
      "the third bell",
      "third bell"
    ],
    "resume": "The Watchers’ departure signal.",
    "texte": "At the third bell, the white tide uncovers the steps of the Low Lighthouse.",
    "infos": {},
    "portrait": ""
  }
];
