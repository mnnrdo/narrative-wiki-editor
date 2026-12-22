const CATEGORIES = {
  personnages: "Personnages",
  groupes: "Groupes",
  lieux: "Lieux",
  notions: "Notions du monde",
  objets: "Objets et indices",
  jeu: "Ce que fait le joueur",
  evenements: "Moments clés"
};

const FICHES = [
  {
    "id": "iris",
    "nom": "Iris",
    "cat": "personnages",
    "statut": "decide",
    "alias": [
      "la cartographe"
    ],
    "resume": "Cartographe de Port-Sel, Iris dessine les routes que la mer efface.",
    "texte": "### La carte inachevée\nSon frère Malo a dessiné une île sur son dernier relevé. Iris ne l’a jamais vue, même depuis le Phare bas.\n\n### Équipement\nElle conserve la Boussole de nacre dans une poche cousue à sa manche.",
    "infos": {
      "Métier": "Cartographe",
      "Attache": "Port-Sel",
      "Frère": "Malo",
      "Guilde": "Les Veilleurs"
    },
    "portrait": ""
  },
  {
    "id": "malo",
    "nom": "Malo",
    "cat": "personnages",
    "statut": "decide",
    "alias": [],
    "resume": "Frère d’Iris et gardien du Phare bas.",
    "texte": "Il connaît le signal des Veilleurs. À chaque marée blanche, il change une lentille du phare.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "brune",
    "nom": "Brune",
    "cat": "personnages",
    "statut": "decide",
    "alias": [
      "la capitaine"
    ],
    "resume": "Capitaine des Veilleurs, chargée de fermer les digues pendant la marée blanche.",
    "texte": "### Autorité du port\nBrune veille à ce qu’aucun habitant ne reste sur la chaussée après le troisième coup.\n\n### Soupçons\nElle soupçonne Malo d’avoir modifié la lentille du Phare bas sans l’accord des Veilleurs.",
    "infos": {
      "Fonction": "Capitaine",
      "Guilde": "Les Veilleurs",
      "Poste": "Port-Sel"
    },
    "portrait": ""
  },
  {
    "id": "port",
    "nom": "Port-Sel",
    "cat": "lieux",
    "statut": "decide",
    "alias": [],
    "resume": "Un port suspendu entre deux falaises de sel.",
    "texte": "### Les quais\nLes Veilleurs habitent au-dessus du marché aux cartes. Une passerelle conduit au Phare bas.",
    "infos": {},
    "portrait": "port.png"
  },
  {
    "id": "phare",
    "nom": "Phare bas",
    "cat": "lieux",
    "statut": "decide",
    "alias": [
      "le phare"
    ],
    "resume": "Un phare dont la lumière éclaire le fond de la mer.",
    "texte": "Malo en garde la clef. On peut le rejoindre à pied depuis Port-Sel.",
    "infos": {
      "Gardien": "Malo",
      "Accès": "Port-Sel"
    },
    "portrait": "phare.png"
  },
  {
    "id": "boussole",
    "nom": "Boussole de nacre",
    "cat": "objets",
    "statut": "decide",
    "alias": [
      "la boussole"
    ],
    "resume": "Une aiguille qui indique le dernier endroit où son propriétaire a menti.",
    "texte": "Iris l’a trouvée sous le ponton de Port-Sel. Malo refuse de la toucher.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "guilde",
    "nom": "Les Veilleurs",
    "cat": "groupes",
    "statut": "decide",
    "alias": [
      "les veilleurs",
      "veilleurs"
    ],
    "resume": "Les gardiens des balises de Port-Sel.",
    "texte": "Malo connaît chacun de leurs signaux.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "maree",
    "nom": "Marée blanche",
    "cat": "notions",
    "statut": "decide",
    "alias": [
      "marée blanche"
    ],
    "resume": "Quand le sel remonte, les routes apparaissent sous les vagues.",
    "texte": "La marée blanche ne dure que sept minutes. Les Veilleurs la mesurent à la cloche.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "sonde",
    "nom": "Sonder",
    "cat": "jeu",
    "statut": "decide",
    "alias": [
      "sonder"
    ],
    "resume": "Tracer un passage à la perche.",
    "texte": "Iris peut sonder les hauts-fonds en partant du Phare bas.",
    "infos": {},
    "portrait": ""
  },
  {
    "id": "appel",
    "nom": "Le troisième coup",
    "cat": "evenements",
    "statut": "decide",
    "alias": [
      "le troisième coup",
      "troisième coup"
    ],
    "resume": "Le signal de départ des Veilleurs.",
    "texte": "Au troisième coup, la marée blanche découvre les marches du Phare bas.",
    "infos": {},
    "portrait": ""
  }
];
