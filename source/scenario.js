const SCENARIO = [
  {
    "id": "prologue",
    "kicker": "Prologue",
    "titre": "Une carte mouillée",
    "resume": "Le paquet de Malo arrive à Port-Sel.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-lettre",
        "titre": "La lettre sans timbre",
        "texte": "Iris trouve une enveloppe pleine de sel.",
        "suivants": [
          "demo-encre"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris trouve une enveloppe pleine de sel."
      },
      {
        "id": "demo-encre",
        "titre": "L’encre invisible",
        "texte": "Une carte se dessine à la lumière du Phare bas.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Une carte se dessine à la lumière du Phare bas."
      }
    ]
  },
  {
    "id": "acte-1",
    "kicker": "Acte I",
    "titre": "Les sept minutes",
    "resume": "Iris doit retrouver Malo avant que la marée blanche ne recouvre la route du Phare bas.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-cloche",
        "titre": "La cloche du port",
        "texte": "À Port-Sel, Iris entend le troisième coup.",
        "suivants": [
          "demo-route"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "valide",
        "histoire": "Iris replie la carte. La cloche de Port-Sel n’a sonné que deux fois depuis la disparition de Malo.\n\nAu troisième coup, la mer se retire d’un seul bloc. Sur les marches du Phare bas, quelqu’un a posé une lampe allumée.",
        "premium": "La cloche sonne. Une troisième fois. Iris lâche sa plume. Au pied du Phare bas, une lampe brûle sous l’eau.",
        "brouillon": "Iris entend le signal de Malo.",
        "notes": "Exemple fictif de note de mise en scène.",
        "traduction": "The bell rings a third time.",
        "revisions": [
          {
            "id": "rev-demo",
            "date": "2026-12-20",
            "reason": "Préciser la position de la lampe.",
            "before": "une lampe brille",
            "after": "une lampe brûle sous l’eau",
            "prefix": "Au pied du Phare bas, ",
            "suffix": "."
          }
        ]
      },
      {
        "id": "demo-route",
        "titre": "Choisir le passage",
        "texte": "Longer les quais ou traverser à marée basse.",
        "suivants": [
          "demo-digue",
          "demo-sable"
        ],
        "type": "choix",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Les Veilleurs déroulent une corde au-dessus de la jetée. Dans le sable, une file d’empreintes disparaît déjà.\n\nIris serre la Boussole de nacre. L’aiguille oscille entre les deux chemins.",
        "premium": "La corde est sûre. Les empreintes sont fraîches. Il reste six minutes."
      },
      {
        "id": "demo-digue",
        "titre": "La vieille digue",
        "texte": "Brune et les Veilleurs ouvrent la barrière.",
        "suivants": [
          "demo-seuil"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris",
          "brune"
        ],
        "etat": "relire",
        "histoire": "Brune déverrouille la barrière de la vieille digue à contrecœur. « Sept minutes, pas une de plus, Iris. Si Malo a touché à la lentille, il répondra devant les Veilleurs. »"
      },
      {
        "id": "demo-sable",
        "titre": "Les pas sous la mer",
        "texte": "Iris doit sonder le sable pour atteindre la tour.",
        "suivants": [
          "demo-seuil"
        ],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "encours",
        "histoire": "Iris doit sonder le sable pour atteindre la tour."
      },
      {
        "id": "demo-seuil",
        "titre": "Sous la lentille",
        "texte": "Malo attend Iris au Phare bas.",
        "suivants": [
          "demo-fin"
        ],
        "type": "scene",
        "lieu": "phare",
        "personnages": [
          "iris",
          "malo"
        ],
        "etat": "relire",
        "histoire": "Malo regarde la mer à travers un verre fendu.\n\n« Ce n’est pas une île, Iris. C’est le toit de notre maison. »"
      },
      {
        "id": "demo-fin",
        "titre": "La lumière inversée",
        "texte": "Iris tourne la lentille vers Port-Sel.",
        "suivants": [],
        "type": "fin",
        "lieu": "phare",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris tourne la lentille vers Port-Sel."
      },
      {
        "id": "demo-aiguille",
        "titre": "La nacre perdue",
        "texte": "Rendre la Boussole de nacre à Brune et aux Veilleurs.",
        "suivants": [],
        "type": "scene",
        "lieu": "port",
        "personnages": [
          "iris",
          "brune"
        ],
        "etat": "idee",
        "histoire": "Ébauche : Iris remet la Boussole de nacre à Brune sur le quai, en évoquant la maison noyée sous le phare.",
        "depuis": "demo-route",
        "prerequis": [
          "Avoir entendu le troisième coup",
          "Posséder la Boussole de nacre"
        ]
      },
      {
        "id": "demo-signal",
        "titre": "Le secret de Malo",
        "texte": "Voir le signal depuis la galerie du Phare bas.",
        "suivants": [],
        "type": "envers",
        "lieu": "phare",
        "personnages": [
          "malo"
        ],
        "etat": "relire",
        "histoire": "Voir le signal depuis la galerie du Phare bas.",
        "depuis": "demo-seuil",
        "prerequis": [
          "Avoir retrouvé Malo"
        ]
      }
    ]
  },
  {
    "id": "acte-2",
    "kicker": "Acte II",
    "titre": "La maison noyée",
    "resume": "Le fond de la mer devient une carte.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-toit",
        "titre": "Le toit de cuivre",
        "texte": "Iris aperçoit une cheminée sous la surface.",
        "suivants": [
          "demo-plongee"
        ],
        "type": "scene",
        "lieu": "phare",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris aperçoit une cheminée sous la surface."
      },
      {
        "id": "demo-plongee",
        "titre": "La dernière minute",
        "texte": "Malo et Iris plongent ensemble.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris",
          "malo"
        ],
        "etat": "relire",
        "histoire": "Malo et Iris plongent ensemble."
      }
    ]
  },
  {
    "id": "epilogue",
    "kicker": "Épilogue",
    "titre": "La huitième minute",
    "resume": "Une nouvelle route pour les Veilleurs.",
    "statut": "decide",
    "noeuds": [
      {
        "id": "demo-choix",
        "titre": "La carte au matin",
        "texte": "Iris doit décider du sort de sa carte.",
        "suivants": [
          "demo-retour",
          "demo-secret"
        ],
        "type": "choix",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris doit décider du sort de sa carte."
      },
      {
        "id": "demo-retour",
        "titre": "Le port au matin",
        "texte": "À Port-Sel, Iris dessine enfin son île sur la carte des Veilleurs sous le regard de Brune.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris",
          "brune"
        ],
        "etat": "relire",
        "histoire": "À Port-Sel, Iris dessine enfin son île sur la carte des Veilleurs. Brune pose son compas sur le trait encore humide et hoche la tête."
      },
      {
        "id": "demo-secret",
        "titre": "Le pli secret",
        "texte": "Iris confie son dessin à Malo et replie la carte.",
        "suivants": [],
        "type": "fin",
        "lieu": "port",
        "personnages": [
          "iris"
        ],
        "etat": "relire",
        "histoire": "Iris confie son dessin à Malo et replie la carte."
      }
    ]
  }
];
